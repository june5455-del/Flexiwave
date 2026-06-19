/* Works landing — curated masonry (CSS grid + JS row-span) + filter + reveal */
(function(){
  const grid = document.getElementById('grid');
  if(!grid || !window.PROJECTS) return;
  const countEl = document.getElementById('count');
  const filters = document.getElementById('filters');
  const collection = grid.dataset.collection || 'works';   // 'works' | 'awards'
  const ROWGAP = 38;          // vertical gutter, expressed in 1px auto-rows
  let io;

  const ordered = (list) =>
    list.slice().sort((a,b) => (b.featured?1:0) - (a.featured?1:0));

  function cardHTML(p){
    const badge = p.award ? `<span class="card__badge">${p.award}</span>` : '';
    const label = `${p.title} — ${p.subtitle}`;
    return `<a class="card" href="project.html?id=${encodeURIComponent(p.id)}" aria-label="${label}">
      <div class="card__inner">
        <div class="card__frame" style="aspect-ratio:${p.ar}">
          ${badge}
          <img class="card__img" src="${p.img}" alt="${label}" loading="lazy" decoding="async">
        </div>
        <div class="card__meta">
          <span class="card__title">${p.title}</span>
          <span class="card__sub">${p.category} · ${p.year}</span>
        </div>
      </div>
    </a>`;
  }

  function layout(){
    grid.querySelectorAll('.card').forEach(card => {
      const inner = card.querySelector('.card__inner');
      const h = (inner || card).getBoundingClientRect().height;
      card.style.gridRowEnd = 'span ' + (Math.ceil(h) + ROWGAP);
    });
  }

  function reveal(){
    const cards = [...grid.querySelectorAll('.card')];
    if(!('IntersectionObserver' in window)){ cards.forEach(c => c.classList.add('is-in')); return; }
    if(io) io.disconnect();
    io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, {rootMargin:'0px 0px -6% 0px'});
    cards.forEach((c,i) => { c.style.transitionDelay = (Math.min(i,9) * 38) + 'ms'; io.observe(c); });
  }

  function render(group){
    let list = collection === 'awards' ? PROJECTS.filter(p => p.award) : PROJECTS;
    if (collection === 'works' && group && group !== 'all') list = list.filter(p => p.group === group);
    const items = ordered(list);
    grid.innerHTML = items.map(cardHTML).join('');
    if(countEl) countEl.textContent = items.length + (items.length === 1 ? ' Project' : ' Projects');
    layout();
    reveal();
    grid.querySelectorAll('img').forEach(img => {
      if(!img.complete) img.addEventListener('load', layout, {once:true});
    });
  }

  if(filters){
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('.chip');
      if(!b) return;
      filters.querySelectorAll('.chip').forEach(c => c.classList.toggle('is-active', c === b));
      render(b.dataset.group);
    });
  }

  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(layout, 120); });
  window.addEventListener('load', layout);
  setTimeout(layout, 320);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

  render('all');
})();
