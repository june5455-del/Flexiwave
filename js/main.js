/* shared: nav scroll state · footer year */
(function(){
  const nav = document.getElementById('nav');
  if(nav){
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 6);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive:true});
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
