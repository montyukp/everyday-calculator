(function(){
  function q(sel, root=document){ return root.querySelector(sel); }
  function qAll(sel, root=document){ return Array.from(root.querySelectorAll(sel)); }
  const carousel = q('#main-carousel');
  if(!carousel) return;
  const prev = q('[data-carousel-prev]');
  const next = q('[data-carousel-next]');
  const step = () => Math.max(carousel.clientWidth * 0.7, 240);
  prev && prev.addEventListener('click', ()=> carousel.scrollBy({left: -step(), behavior: 'smooth'}));
  next && next.addEventListener('click', ()=> carousel.scrollBy({left: step(), behavior: 'smooth'}));
  // enable keyboard arrows when focused
  carousel.setAttribute('tabindex','0');
  carousel.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowRight') carousel.scrollBy({left: step(), behavior: 'smooth'});
    if(e.key === 'ArrowLeft') carousel.scrollBy({left: -step(), behavior: 'smooth'});
  });
})();
