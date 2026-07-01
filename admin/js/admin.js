/* FlexiWave Admin — mock CMS (목업, 백엔드 없음)
   Tabs: Main(featured order) · Works(all + group filter) · Awards(award order)
   각 탭에서 드래그앤드롭으로 순서 변경. */
(function(){
  if(!window.PROJECTS){ console.error('data.js not loaded'); return; }

  /* ── state (localStorage에 편집 지속 저장) ───────────────────────────── */
  const STORE = 'flexiwave_admin_v1';
  function loadSaved(){ try{ const s = localStorage.getItem(STORE); return s ? JSON.parse(s) : null; }catch(_){ return null; } }
  const saved = loadSaved();

  const defAward = (window.AWARD_ORDER && window.AWARD_ORDER.length)
    ? window.AWARD_ORDER.slice()
    : window.PROJECTS.filter(p => p.award).map(p => p.id);

  let projects   = (saved && saved.projects)   ? saved.projects.slice()   : window.PROJECTS.slice();
  let mainOrder  = (saved && saved.mainOrder)  ? saved.mainOrder.slice()  : (window.MAIN_FEATURED || []).slice();
  let awardOrder = (saved && saved.awardOrder) ? saved.awardOrder.slice() : defAward;
  let tab        = 'main';
  let group      = 'all';
  let activeId   = null;
  let dragSrc    = null;
  let pending    = {};   // staged image changes for the open form

  const TAB_HINT = {
    main:   'Featured order · drag to reorder',
    works:  'All projects · drag to reorder',
    awards: 'Award showcase order · drag to reorder',
  };

  const listEl   = document.getElementById('proj-list');
  const countEl  = document.getElementById('proj-count');
  const hintEl   = document.getElementById('tab-hint');
  const tabsEl   = document.getElementById('tabs');
  const filterEl = document.getElementById('works-filter');
  const formEl   = document.getElementById('edit-form');
  const emptyEl  = document.getElementById('edit-empty');
  const toastEl  = document.getElementById('toast');

  const byId = id => projects.find(p => p.id === id);

  /* ── toast ─────────────────────────────────────────────────────────── */
  function toast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  /* ── persistence / export / import ──────────────────────────────────── */
  function saveState(){
    try{ localStorage.setItem(STORE, JSON.stringify({projects, mainOrder, awardOrder, ts:Date.now()})); markSaved(); }catch(_){}
  }
  function markSaved(){
    const el = document.getElementById('save-hint');
    if(el) el.textContent = 'Saved locally · ' + new Date().toLocaleTimeString();
  }
  function download(name, text){
    const b = new Blob([text], {type:'text/plain'});
    const u = URL.createObjectURL(b);
    const a = document.createElement('a');
    a.href = u; a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(u), 600);
  }
  function exportDataJs(){
    const clean = projects.map(p => {
      const o = {};
      Object.keys(p).forEach(k => { if(p[k] !== undefined && p[k] !== '') o[k] = p[k]; });
      return o;
    });
    const text =
      '/* FlexiWave portfolio data — exported from admin ' + new Date().toISOString().slice(0,10) + ' */\n' +
      'window.PROJECTS = ' + JSON.stringify(clean, null, 2) + ';\n\n' +
      'window.MAIN_FEATURED = ' + JSON.stringify(mainOrder) + ';\n\n' +
      'window.AWARD_ORDER = ' + JSON.stringify(awardOrder) + ';\n';
    download('data.js', text);
    toast('Exported data.js — 저장소 js/data.js 를 이 파일로 교체');
  }
  function importData(text){
    try{
      const sb = {};
      new Function('window', text)(sb);         // 본인이 export한 data.js 파일 실행
      if(!Array.isArray(sb.PROJECTS) || !sb.PROJECTS.length) throw new Error('PROJECTS를 찾을 수 없습니다');
      projects   = sb.PROJECTS;
      mainOrder  = Array.isArray(sb.MAIN_FEATURED) ? sb.MAIN_FEATURED : [];
      awardOrder = Array.isArray(sb.AWARD_ORDER)  ? sb.AWARD_ORDER  : projects.filter(p=>p.award).map(p=>p.id);
      activeId = null; saveState();
      formEl.style.display = 'none'; emptyEl.style.display = '';
      renderList();
      toast('Imported · ' + projects.length + ' items');
    }catch(e){ alert('불러오기 실패: ' + e.message); }
  }
  function resetToData(){
    if(!confirm('편집 내용을 모두 버리고 사이트의 data.js 기준으로 초기화할까요?')) return;
    localStorage.removeItem(STORE);
    location.reload();
  }

  /* ── current collection (returns array of projects in display order) ─── */
  function currentItems(){
    if(tab === 'main')   return mainOrder.map(byId).filter(Boolean);
    if(tab === 'awards') return awardOrder.map(byId).filter(Boolean);
    // works
    let list = projects.slice();
    if(group !== 'all') list = list.filter(p => p.group === group);
    return list;
  }

  /* ── sidebar list ───────────────────────────────────────────────────── */
  function renderList(){
    const items = currentItems();
    countEl.textContent = items.length + (items.length === 1 ? ' item' : ' items');
    hintEl.textContent  = TAB_HINT[tab];
    filterEl.style.display = (tab === 'works') ? 'flex' : 'none';

    const numbered = (tab === 'main' || tab === 'awards' || group === 'all');

    listEl.innerHTML = items.map((p,idx) => `
      <div class="proj-row${p.id===activeId?' is-active':''}"
           data-id="${p.id}" data-idx="${idx}" draggable="true">
        <div class="drag-handle" title="Drag to reorder"><i></i><i></i><i></i></div>
        ${numbered ? `<span class="proj-row__no">${idx+1}</span>` : ''}
        <img class="proj-row__thumb" src="../${p.img}" alt="${p.title}">
        <div class="proj-row__info">
          <div class="proj-row__title">${p.title}</div>
          <div class="proj-row__meta">${p.category} · ${p.year}</div>
        </div>
        ${p.award ? '<div class="award-dot" title="'+p.award+'"></div>' : ''}
      </div>
    `).join('');

    listEl.querySelectorAll('.proj-row').forEach(row => {
      row.addEventListener('click', e => { if(!e.target.closest('.drag-handle')) openProject(row.dataset.id); });
      row.addEventListener('dragstart', onDragStart);
      row.addEventListener('dragover',  onDragOver);
      row.addEventListener('dragleave', onDragLeave);
      row.addEventListener('drop',      onDrop);
      row.addEventListener('dragend',   onDragEnd);
    });
  }

  /* ── drag & drop reorder ────────────────────────────────────────────── */
  function reorderAllowed(){
    // Works 탭에서 'all'이 아닐 때(필터 적용)는 부분 목록이라 정렬 비활성
    return !(tab === 'works' && group !== 'all');
  }
  function onDragStart(e){
    if(!reorderAllowed()){ e.preventDefault(); return; }
    dragSrc = this;
    this.classList.add('is-dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', this.dataset.idx);
  }
  function onDragOver(e){
    if(!dragSrc) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    listEl.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
    if(this !== dragSrc) this.classList.add('drag-over');
  }
  function onDragLeave(){ this.classList.remove('drag-over'); }
  function onDrop(e){
    e.preventDefault();
    if(!dragSrc || this === dragSrc) return;
    const from = parseInt(dragSrc.dataset.idx);
    const to   = parseInt(this.dataset.idx);
    move(from, to);
    saveState();
    renderList();
    toast('Order updated · ' + capitalize(tab));
  }
  function onDragEnd(){
    listEl.querySelectorAll('.proj-row').forEach(el => el.classList.remove('is-dragging','drag-over'));
    dragSrc = null;
  }

  /* apply move to the right backing array */
  function move(from, to){
    if(tab === 'main'){
      const [m] = mainOrder.splice(from,1);  mainOrder.splice(to,0,m);
    } else if(tab === 'awards'){
      const [m] = awardOrder.splice(from,1); awardOrder.splice(to,0,m);
    } else {
      const [m] = projects.splice(from,1);   projects.splice(to,0,m);
    }
  }

  /* ── tabs & filter ──────────────────────────────────────────────────── */
  tabsEl.addEventListener('click', e => {
    const b = e.target.closest('.tab');
    if(!b) return;
    tab = b.dataset.tab;
    tabsEl.querySelectorAll('.tab').forEach(t => t.classList.toggle('is-active', t === b));
    renderList();
  });
  filterEl.addEventListener('click', e => {
    const b = e.target.closest('.wf-chip');
    if(!b) return;
    group = b.dataset.group;
    filterEl.querySelectorAll('.wf-chip').forEach(c => c.classList.toggle('is-active', c === b));
    renderList();
  });

  /* ── edit form ──────────────────────────────────────────────────────── */
  function openProject(id){
    activeId = id;
    pending = {};
    const p = byId(id);
    if(!p) return;
    renderList();
    emptyEl.style.display = 'none';
    formEl.style.display  = 'block';
    formEl.innerHTML = buildForm(p);
    bindForm(p);
  }

  function awardShowcase(p){
    const frameSrc = p.awardImg   || p.img;
    const thumbSrc = p.awardThumb || p.img;
    return `
      <p class="sec-label">Award Showcase — shown on Awards page</p>
      <div class="field-group">
        <div class="award-img-grid">
          <div class="aw-img">
            <label class="aw-img__label">Certificate image <em>(main frame)</em></label>
            <div class="img-area">
              <img class="img-preview" id="awimg-preview" src="../${frameSrc}" alt="">
              <div class="img-side">
                <button class="btn-ghost btn-sm" id="btn-awimg" type="button">Upload certificate</button>
                <input type="file" id="awimg-input" accept="image/*">
                <span class="img-path" id="awimg-path">${p.awardImg || '— using product image'}</span>
              </div>
            </div>
          </div>
          <div class="aw-img">
            <label class="aw-img__label">Product thumbnail <em>(link button)</em></label>
            <div class="img-area">
              <img class="img-preview" id="awthumb-preview" src="../${thumbSrc}" alt="">
              <div class="img-side">
                <button class="btn-ghost btn-sm" id="btn-awthumb" type="button">Upload thumbnail</button>
                <input type="file" id="awthumb-input" accept="image/*">
                <span class="img-path" id="awthumb-path">${p.awardThumb || '— using product image'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>`;
  }

  function buildForm(p){
    const ar = p.ar || '4 / 3';
    const inMain = mainOrder.includes(p.id);
    const showAward = !!p.award || tab === 'awards';
    return `
      <div class="edit-head">
        <h2 class="edit-head__title">${p.title}</h2>
        <div class="edit-head__actions">
          <button class="btn-ghost btn-sm" id="btn-cancel">Cancel</button>
          <button class="btn-primary btn-sm" id="btn-save">Save changes</button>
        </div>
      </div>

      <p class="sec-label">Cover Image</p>
      <div class="field-group">
        <div class="img-area">
          <img class="img-preview" id="img-preview" src="../${p.img}" alt="">
          <div class="img-side">
            <button class="btn-ghost btn-sm" id="btn-img">Change image</button>
            <input type="file" id="img-input" accept="image/*">
            <span class="img-path" id="img-path">${p.img}</span>
            <span class="img-note">※ 실제 이미지 파일을 저장소 <b>assets/img/</b> 에 같은 이름으로 넣어야 사이트에 표시됩니다. (미리보기는 임시)</span>
            <div class="field" style="margin-top:6px">
              <label>Aspect ratio</label>
              <select id="f-ar">
                <option value="4 / 3" ${ar==='4 / 3'?'selected':''}>Landscape 4:3</option>
                <option value="3 / 4" ${ar==='3 / 4'?'selected':''}>Portrait 3:4</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <p class="sec-label">Placement</p>
      <div class="field-group">
        <label class="check-row">
          <input type="checkbox" id="f-main" ${inMain?'checked':''}>
          <span>Show on <b>Main</b> (featured)</span>
        </label>
        <div class="field-row">
          <div class="field">
            <label>Group (Works filter)</label>
            <select id="f-group">
              <option value="award"   ${p.group==='award'  ?'selected':''}>Award</option>
              <option value="product" ${p.group==='product'?'selected':''}>Product</option>
              <option value="etc"     ${p.group==='etc'    ?'selected':''}>ETC</option>
            </select>
          </div>
          <div class="field">
            <label>Award (blank = none → hidden from Awards)</label>
            <input id="f-award" type="text" placeholder="e.g. Red Dot 2019" value="${esc(p.award||'')}">
          </div>
        </div>
      </div>

      ${showAward ? awardShowcase(p) : ''}

      <p class="sec-label">Basic Info</p>
      <div class="field-group">
        <div class="field-row">
          <div class="field"><label>Title</label><input id="f-title" type="text" value="${esc(p.title)}"></div>
          <div class="field"><label>Subtitle</label><input id="f-subtitle" type="text" value="${esc(p.subtitle||'')}"></div>
        </div>
        <div class="field-row">
          <div class="field"><label>Category</label><input id="f-category" type="text" value="${esc(p.category||'')}"></div>
          <div class="field"><label>Year</label><input id="f-year" type="number" value="${p.year||''}"></div>
        </div>
      </div>

      <p class="sec-label">Credits</p>
      <div class="field-group">
        <div class="field-row">
          <div class="field"><label>Client</label><input id="f-client" type="text" value="${esc(p.client||'')}"></div>
          <div class="field"><label>Role</label><input id="f-role" type="text" value="${esc(p.role||'')}"></div>
        </div>
        <div class="field"><label>Scope</label><input id="f-scope" type="text" value="${esc(p.scope||'')}"></div>
        <div class="field"><label>Tags (comma-separated)</label><input id="f-tags" type="text" value="${(p.tags||[]).join(', ')}"></div>
      </div>

      <p class="sec-label">Content</p>
      <div class="field-group">
        <div class="field"><label>Intro text</label><textarea id="f-intro">${esc(p.intro||'')}</textarea></div>
      </div>

      <div style="display:flex;gap:8px;padding-top:8px">
        <button class="btn-ghost btn-sm" id="btn-cancel2">Cancel</button>
        <button class="btn-primary" id="btn-save2">Save changes</button>
      </div>
    `;
  }

  function bindForm(p){
    /* generic image picker helper */
    function picker(btnId, inputId, previewId, pathId, key){
      const btn = document.getElementById(btnId);
      const input = document.getElementById(inputId);
      if(!btn || !input) return;
      btn.addEventListener('click', () => input.click());
      input.addEventListener('change', function(){
        const file = this.files[0]; if(!file) return;
        const url = URL.createObjectURL(file);
        document.getElementById(previewId).src = url;
        document.getElementById(pathId).textContent = 'assets/img/' + file.name + ' (pending upload)';
        pending[key] = { url, name:file.name };
      });
    }
    picker('btn-img',     'img-input',     'img-preview',     'img-path',     'img');
    picker('btn-awimg',   'awimg-input',   'awimg-preview',   'awimg-path',   'awardImg');
    picker('btn-awthumb', 'awthumb-input', 'awthumb-preview', 'awthumb-path', 'awardThumb');

    ['btn-cancel','btn-cancel2'].forEach(id => {
      const el = document.getElementById(id);
      if(el) el.addEventListener('click', () => {
        formEl.style.display = 'none'; emptyEl.style.display = '';
        activeId = null; renderList();
      });
    });

    ['btn-save','btn-save2'].forEach(id => {
      const el = document.getElementById(id);
      if(el) el.addEventListener('click', () => saveProject(p));
    });
  }

  function saveProject(p){
    const idx = projects.findIndex(x => x.id === p.id);
    if(idx < 0) return;
    const wasAward = !!projects[idx].award;
    const next = Object.assign({}, projects[idx], {
      title:    val('f-title'),
      subtitle: val('f-subtitle'),
      category: val('f-category'),
      year:     parseInt(val('f-year')) || p.year,
      group:    val('f-group'),
      award:    val('f-award') || undefined,
      client:   val('f-client'),
      role:     val('f-role'),
      scope:    val('f-scope'),
      intro:    val('f-intro'),
      tags:     val('f-tags').split(',').map(t=>t.trim()).filter(Boolean),
      ar:       val('f-ar'),
    });
    /* 이미지: 실제 업로드가 아니라 경로만 저장(정적 사이트). 파일은 assets/img/에 직접 넣어야 함. */
    if(pending.img)        next.img        = 'assets/img/' + pending.img.name;
    if(pending.awardImg)   next.awardImg   = 'assets/img/' + pending.awardImg.name;
    if(pending.awardThumb) next.awardThumb = 'assets/img/' + pending.awardThumb.name;

    projects[idx] = next;

    /* sync Main membership from checkbox */
    const inMain = document.getElementById('f-main').checked;
    const mPos = mainOrder.indexOf(p.id);
    if(inMain && mPos < 0) mainOrder.push(p.id);
    if(!inMain && mPos >= 0) mainOrder.splice(mPos,1);

    /* sync Awards membership from award field */
    const isAward = !!next.award;
    const aPos = awardOrder.indexOf(p.id);
    if(isAward && aPos < 0) awardOrder.push(p.id);
    if(!isAward && aPos >= 0) awardOrder.splice(aPos,1);

    saveState();
    renderList();
    openProject(p.id);
    toast('Saved · ' + next.title);
  }

  /* ── helpers ────────────────────────────────────────────────────────── */
  function val(id){ return document.getElementById(id).value.trim(); }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;'); }
  function capitalize(s){ return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ── init ────────────────────────────────────────────────────────────── */
  const btnEx  = document.getElementById('btn-export');
  const btnRe  = document.getElementById('btn-reset');
  const btnIm  = document.getElementById('btn-import');
  const fileIm = document.getElementById('import-file');
  if(btnEx) btnEx.addEventListener('click', exportDataJs);
  if(btnRe) btnRe.addEventListener('click', resetToData);
  if(btnIm && fileIm){
    btnIm.addEventListener('click', () => fileIm.click());
    fileIm.addEventListener('change', function(){
      const f = this.files[0]; if(!f) return;
      const r = new FileReader();
      r.onload = () => importData(r.result);
      r.readAsText(f);
      this.value = '';
    });
  }
  if(saved) markSaved();
  renderList();
})();
