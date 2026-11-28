(() => {
  document.documentElement.classList.add("js");
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  const main = document.querySelector('main');
  const footer = document.querySelector('footer');
  const mobile = matchMedia('(max-width: 767px)');
  function setMenu(open, restoreFocus = false) {
    document.body.classList.toggle('menu-open', open);
    toggle?.setAttribute('aria-expanded', String(open));
    toggle?.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    if (main) main.inert = open;
    if (footer) footer.inert = open;
    if (restoreFocus) toggle?.focus();
  }
  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav?.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', event => {
    if (!document.body.classList.contains('menu-open')) return;
    if (event.key === 'Escape') { setMenu(false, true); return; }
    if (event.key === 'Tab') {
      const focusable = [...header.querySelectorAll('a, button')];
      const first = focusable[0], last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  mobile.addEventListener('change', () => setMenu(false));
  const onScroll = () => header?.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
  const form = document.querySelector('#project-form');
  if (!form) return;
  const preview = document.querySelector('#message-preview');
  const status = document.querySelector('#form-status');
  function message() {
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const place = String(data.get('place') || '').trim();
    const need = String(data.get('need') || '').trim();
    return `Bonjour Olivier,${name ? ` je m’appelle ${name} et` : ''} je souhaite discuter d’un chantier avec KSEO.${place ? `\n\nLieu : ${place}` : ''}${need ? `\n\nMon besoin : ${need}` : ''}\n\nPouvons-nous en discuter ?`;
  }
  function update() { preview.textContent = message(); status.textContent = ''; }
  form.addEventListener('input', update); update();
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(message());
      status.textContent = 'Message copié. Il est prêt à être partagé lorsque vous aurez les coordonnées d’Olivier.';
    } catch {
      const range = document.createRange(); range.selectNodeContents(preview);
      const selection = getSelection(); selection.removeAllRanges(); selection.addRange(range);
      status.textContent = 'Copiez le texte sélectionné avec le menu de votre navigateur ou Ctrl/Cmd + C.';
    }
  });
  form.querySelectorAll("input, textarea, button").forEach(control => { control.disabled = false; });
  update();
})();
