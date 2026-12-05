(function () {
  const BREAKPOINT = 960;

  function init() {
    const navs = document.querySelectorAll('nav.nav');
    navs.forEach(setupNav);
  }

  function setupNav(nav) {
    const inner = nav.querySelector('.nav-inner');
    const items = nav.querySelector('.nav-items');
    if (!inner || !items) return;
    if (nav.querySelector('.nav-toggle')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-toggle';
    btn.setAttribute('aria-label', 'Toggle navigation menu');
    btn.setAttribute('aria-expanded', 'false');

    for (let i = 0; i < 3; i++) {
      const bar = document.createElement('span');
      bar.className = 'nt-bar';
      btn.appendChild(bar);
    }

    inner.appendChild(btn);

    btn.addEventListener('click', () => {
      const isOpen = nav.classList.contains('open');
      if (isOpen) {
        closeMenu(nav, btn);
      } else {
        openMenu(nav, btn);
      }
    });

    const links = items.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        closeMenu(nav, btn);
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu(nav, btn);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > BREAKPOINT && nav.classList.contains('open')) {
        closeMenu(nav, btn);
      }
    });
  }

  function openMenu(nav, btn) {
    nav.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu(nav, btn) {
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
