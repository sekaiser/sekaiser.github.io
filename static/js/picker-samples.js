// The exported examples and their anchor links also work without scripting.
(() => {
  const samples = document.querySelector('.picker-samples');
  const nav = samples?.querySelector('nav');
  if (!nav) return;
  const links = [...nav.querySelectorAll('a')];
  const versions = links.map(link => document.getElementById(link.hash.slice(1)));
  if (versions.some(version => !version?.querySelector('.code-toolbar'))) return;

  function show(index) {
    const active = versions[index];
    active.hidden = false;
    // Keep Berlin's syntax highlighting, copy action and line anchors intact.
    active.querySelector('.code-toolbar').prepend(nav);
    versions.forEach((version, i) => {
      version.hidden = i !== index;
      if (i === index) links[i].setAttribute('aria-current', 'true');
      else links[i].removeAttribute('aria-current');
    });
  }

  function followFragment() {
    const target = document.getElementById(location.hash.slice(1));
    const index = versions.findIndex(version => version.contains(target));
    if (index < 0) {
      if (!location.hash || location.hash === '#implement-the-picker') show(0);
      return;
    }
    const wasHidden = versions[index].hidden;
    show(index);
    if (wasHidden) target.scrollIntoView();
  }

  nav.addEventListener('click', event => {
    const index = links.indexOf(event.target);
    if (index < 0 || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    const link = links[index];
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    show(index);
    link.focus({preventScroll: true});
  });
  window.addEventListener('hashchange', followFragment);
  show(0);
  followFragment();
})();
