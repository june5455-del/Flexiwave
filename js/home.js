/* Main (landing) — 6 featured works as wide blocks, stacked, reveal on scroll */
(function(){
  const wrap = document.getElementById('featured');
  if(!wrap || !window.PROJECTS) return;

  const ids = window.MAIN_FEATURED || PROJECTS.filter(p => p.featured).map(p => p.id);
  const items = ids.map(id => PROJECTS.find(p => p.id === id)).filter(Boolean);

  const countEl = document.getElementById('home-count');
  if(countEl) countEl.textContent = String(items.length).padStart(2,'0') + ' Projects';

  wrap.innerHTML = items.map((p,i) => {
    const no = String(i+1).padStart(2,'0');
    const label = `${p.title} — ${p.subtitle}`;
    const metaRight = p.award ? `${p.year} · ${p.award}` : `${p.year}`;
    return `<a class="feature" href="project.html?id=${encodeURIComponent(p.id)}" aria-label="${label}">
      <div class="feature__media">
        <img class="feature__img" src="${p.img}" alt="${label}" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async">
      </div>
      <div class="feature__row">
        <div class="feature__l">
          <span class="feature__no">${no}</span>
          <h2 class="feature__title">${p.title}</h2>
        </div>
        <div class="feature__r">
          <span class="feature__sub">${p.subtitle} · ${p.category}</span>
          <span class="feature__meta">${metaRight}</span>
        </div>
      </div>
    </a>`;
  }).join('');

  const blocks = [...wrap.querySelectorAll('.feature')];
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, {rootMargin:'0px 0px -10% 0px'});
    blocks.forEach(b => io.observe(b));
  } else {
    blocks.forEach(b => b.classList.add('is-in'));
  }
})();
