    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));

   
    const phrases = [
    "const dev = {name: 'Saiful Islam' };",
    "stack: ['React', 'Node', 'Express', 'MongoDB']",
    "status: 'open to Software Engineer roles'"
    ];
    const tagEl = document.getElementById('typedTag');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
        tagEl.textContent = phrases[0];
  } else {
        let pIndex = 0, cIndex = 0, deleting = false;
    function typeLoop(){
      const current = phrases[pIndex];
    if(!deleting){
        cIndex++;
        if(cIndex > current.length){
        deleting = true;
    setTimeout(typeLoop, 1400);
    return;
        }
      } else {
        cIndex--;
    if(cIndex === 0){
        deleting = false;
    pIndex = (pIndex + 1) % phrases.length;
        }
      }
    tagEl.innerHTML = current.slice(0, cIndex) + '<span class="cursor"></span>';
    setTimeout(typeLoop, deleting ? 28 : 42);
    }
    typeLoop();
  }

    // Scroll reveal
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('in');
                io.unobserve(e.target);
            }
        });
    }, {threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
        revealEls.forEach(el => el.classList.add('in'));
  }
