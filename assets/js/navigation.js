(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-navigation');
  const media = window.matchMedia('(max-width: 70rem)');
  const groups = [...document.querySelectorAll('.nav-group')];
  function reset() {
    toggle.hidden = !media.matches;
    nav.hidden = media.matches;
    toggle.setAttribute('aria-expanded', String(!nav.hidden));
    groups.forEach(group => { group.open = false; });
  }
  toggle.addEventListener('click', () => {
    nav.hidden = !nav.hidden;
    toggle.setAttribute('aria-expanded', String(!nav.hidden));
  });
  groups.forEach(group => group.addEventListener('toggle', () => {
    if (group.open) groups.forEach(other => { if (other !== group) other.open = false; });
  }));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const group = groups.find(item => item.open && item.contains(document.activeElement));
    if (group) { group.open = false; group.querySelector('summary').focus(); }
    else if (media.matches && !nav.hidden) {
      nav.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    groups.forEach(group => { if (!group.contains(event.target)) group.open = false; });
  });
  media.addEventListener('change', reset);
  reset();
})();
