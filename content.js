(() => {
  const KEY = 'tntu-redesign';

  // #region markup
  const headings = [...document.querySelectorAll('h2')];
  const schedule = headings.find(h => h.textContent.trim().startsWith('Розклади занять'))?.parentElement;
  const content = schedule?.parentElement ?? headings[0]?.parentElement;

  for (let node = content; node && node !== document.body; node = node.parentElement) {
    node.classList.add('tn-wrap');
  }
  content?.classList.add('tn-content');
  schedule?.classList.add('tn-schedule');

  const menu = [...document.querySelectorAll('ul')]
    .find(ul => ul.querySelector(':scope > li > a[href="?p=uk/main"], :scope > li > a[href="?p=en/main"]'));
  menu?.classList.add('tn-menu');
  menu?.parentElement.classList.add('tn-header');
  // #endregion

  // #region mobile menu
  const toggleButton = (className, label, target) => {
    const control = document.createElement('button');
    control.type = 'button';
    control.className = className;
    control.textContent = label;
    control.setAttribute('aria-expanded', 'false');
    control.addEventListener('click', () => control.setAttribute('aria-expanded', target.classList.toggle('tn-open')));
    return control;
  };

  if (menu) {
    menu.before(toggleButton('tn-burger', '☰ Меню', menu));
    menu.querySelectorAll(':scope > li > ul').forEach(submenu => {
      const sub = toggleButton('tn-sub', '▾', submenu.parentElement);
      sub.setAttribute('aria-label', 'Підменю');
      submenu.before(sub);
    });
  }
  // #endregion

  // #region toggle
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tn-toggle';

  const viewport = document.createElement('meta');
  viewport.name = 'viewport';
  viewport.content = 'width=device-width, initial-scale=1';

  const apply = enabled => {
    document.documentElement.classList.toggle('tn-new', enabled);
    if (enabled) document.head.append(viewport);
    else viewport.remove();
    button.textContent = enabled ? 'Старий дизайн' : 'Активувати новий дизайн';
  };

  button.addEventListener('click', () => {
    const enabled = !document.documentElement.classList.contains('tn-new');
    localStorage.setItem(KEY, enabled ? '1' : '0');
    apply(enabled);
  });

  document.body.append(button);
  apply(localStorage.getItem(KEY) === '1');
  // #endregion
})();
