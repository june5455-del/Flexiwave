/* Awards — clean frame gallery
   frame  = award certificate image (awardImg, falls back to product img)
   button = product thumbnail (awardThumb, falls back to product img) → links to project */
(function(){
  const gallery = document.getElementById('shelf-gallery');
  if(!gallery || !window.PROJECTS) return;

  const byId = id => window.PROJECTS.find(p => p.id === id);
  const awards = (window.AWARD_ORDER && window.AWARD_ORDER.length)
    ? window.AWARD_ORDER.map(byId).filter(p => p && p.award)   // 관리자가 정한 순서
    : window.PROJECTS.filter(p => p.award);                     // fallback

  gallery.innerHTML = awards.map(p => {
    const frameSrc = p.awardImg   || p.img;   // 수상 내역(증서) 이미지
    const thumbSrc = p.awardThumb || p.img;   // 제품 썸네일
    return `
    <div class="award-card">
      <a class="award-frame" href="project.html?id=${encodeURIComponent(p.id)}" aria-label="${p.award} — ${p.title}">
        <img src="${frameSrc}" alt="${p.award} certificate" loading="lazy" decoding="async">
        <div class="award-badge">
          <span class="award-badge__name">${p.award}</span>
          <span class="award-badge__year">${p.year}</span>
        </div>
      </a>
      <a class="award-btn" href="project.html?id=${encodeURIComponent(p.id)}">
        <img class="award-btn__thumb" src="${thumbSrc}" alt="${p.title}" loading="lazy" decoding="async">
        <span class="award-btn__text">
          <span class="award-btn__title">${p.title}</span>
          <span class="award-btn__sub">View product</span>
        </span>
        <span class="award-btn__arrow">→</span>
      </a>
    </div>`;
  }).join('');

  if('IntersectionObserver' in window){
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if(e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, {rootMargin:'0px 0px -5% 0px'});
    gallery.querySelectorAll('.award-card').forEach((el,i) => {
      el.style.transitionDelay = (i * 80) + 'ms';
      io.observe(el);
    });
  } else {
    gallery.querySelectorAll('.award-card').forEach(el => el.classList.add('is-in'));
  }
})();
