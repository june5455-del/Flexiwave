/* Project detail — reads ?id=, renders Hero → Info → Content blocks → Prev/Next.
   Pure render from window.PROJECTS (no fetch), so it works from file:// too. */
(function(){
  const root = document.getElementById('detail');
  if(!root || !window.PROJECTS) return;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  const id = new URLSearchParams(location.search).get('id');
  const list = window.PROJECTS;
  const p = list.find(x => x.id === id);

  /* not found ----------------------------------------------------------- */
  if(!p){
    document.title = 'FlexiWave — Not found';
    root.innerHTML = `
      <a class="detail__back" href="works.html"><span>←</span> Works</a>
      <header class="detail__head">
        <div>
          <h1 class="detail__title">Not found</h1>
          <p class="detail__sub">요청한 작업(<code>${esc(id||'—')}</code>)을 찾을 수 없습니다.</p>
        </div>
      </header>`;
    return;
  }

  document.title = `FlexiWave — ${p.title}`;
  const label = `${p.title} — ${p.subtitle}`;

  /* facts (only the fields that exist) ---------------------------------- */
  const fact = (k, v) => v ? `<div class="fact"><span class="fact__k">${k}</span><span class="fact__v">${esc(v)}</span></div>` : '';
  const facts = [
    fact('Client', p.client),
    fact('Role',   p.role),
    fact('Scope',  p.scope),
    fact('Year',   p.year),
    fact('Award',  p.award),
    fact('Tags',   (p.tags && p.tags.length) ? p.tags.join(' · ') : '')
  ].join('');

  /* content blocks = gallery minus the hero image ----------------------- */
  const extra = (p.gallery || []).filter(src => src && src !== p.img);
  const blocks = extra.length ? `
    <div class="section-label">Selected Views</div>
    <div class="blocks">
      ${extra.map(src => `<figure class="block"><img src="${esc(src)}" alt="${esc(label)}" loading="lazy" decoding="async"></figure>`).join('')}
    </div>` : '';

  /* prev / next (wrap around the full archive) -------------------------- */
  const i = list.findIndex(x => x.id === p.id);
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];
  const href = x => `project.html?id=${encodeURIComponent(x.id)}`;

  root.innerHTML = `
    <a class="detail__back" href="works.html"><span>←</span> Works</a>

    <header class="detail__head">
      <div>
        <div class="detail__cat meta">${esc(p.category)}</div>
        <h1 class="detail__title">${esc(p.title)}</h1>
        <p class="detail__sub">${esc(p.subtitle)}</p>
      </div>
      <div class="detail__facts">${facts}</div>
    </header>

    <figure class="detail__hero">
      <img src="${esc(p.img)}" alt="${esc(label)}" loading="eager" decoding="async">
    </figure>

    ${p.intro ? `<div class="block block--text"><p>${esc(p.intro)}</p></div>` : ''}

    ${blocks}

    <nav class="detail__nav" aria-label="More work">
      <a class="pnav" href="${href(prev)}">
        <span class="pnav__k">Prev</span>
        <span class="pnav__t">${esc(prev.title)}</span>
      </a>
      <a class="pnav pnav--next" href="${href(next)}">
        <span class="pnav__k">Next</span>
        <span class="pnav__t">${esc(next.title)}</span>
      </a>
    </nav>`;
})();
