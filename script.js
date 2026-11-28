const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav-principal');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    toggle.setAttribute('aria-label', expanded ? 'Abrir menu' : 'Fechar menu');
    nav.classList.toggle('is-open', !expanded);
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a') && window.matchMedia('(max-width: 700px)').matches) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menu');
      nav.classList.remove('is-open');
    }
  });
}

document.querySelector('#year').textContent = new Date().getFullYear();

const tickerTrack = document.querySelector('.ticker-track');
if (tickerTrack) {
  const originalGroup = tickerTrack.querySelector('.ticker-group');
  let resizeFrame;

  const buildTickerLoop = () => {
    tickerTrack.replaceChildren(originalGroup);
    const groupWidth = originalGroup.getBoundingClientRect().width;
    if (!groupWidth) return;

    while (tickerTrack.scrollWidth < window.innerWidth + groupWidth) {
      const copy = originalGroup.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      tickerTrack.append(copy);
    }

    tickerTrack.style.setProperty('--ticker-distance', `${-groupWidth}px`);
  };

  buildTickerLoop();
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(buildTickerLoop);
  });
}
