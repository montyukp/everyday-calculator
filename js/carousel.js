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
    if(e.key === 'ArrowRight' || e.key === 'PageDown') carousel.scrollBy({left: step(), behavior: 'smooth'});
    if(e.key === 'ArrowLeft' || e.key === 'PageUp') carousel.scrollBy({left: -step(), behavior: 'smooth'});
  });

  const indicatorsContainer = document.querySelector('.tile-indicators');
  let indicators = [];

  const buildIndicators = () => {
    if(!indicatorsContainer) return;
    // Number of discrete positions = how many times we can step across the overflow
    const pages = Math.max(1, Math.ceil((carousel.scrollWidth - carousel.clientWidth) / step()) + 1);
    indicatorsContainer.innerHTML = '';
    indicators = [];
    for(let i=0;i<pages;i++){
      const span = document.createElement('span');
      span.className = 'tile-indicator';
      if(i===0) span.classList.add('active');
      indicatorsContainer.appendChild(span);
      indicators.push(span);
    }
  };

  const updateIndicators = () => {
    if(!indicators.length) return;
    const index = Math.round(carousel.scrollLeft / step());
    indicators.forEach((dot, i) => dot.classList.toggle('active', i === index));
  };

  // Rebuild indicators on load and resize (layout changes affect page count)
  window.addEventListener('load', buildIndicators);
  window.addEventListener('resize', () => { buildIndicators(); updateIndicators(); });
  // Update active indicator on scroll
  carousel.addEventListener('scroll', () => {
    window.requestAnimationFrame(updateIndicators);
  });
})();
