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
  const button_ = (className, label, name) => {
    const control = document.createElement('button');
    control.type = 'button';
    control.className = className;
    control.textContent = label;
    control.setAttribute('aria-label', name);
    return control;
  };

  if (menu) {
    menu.querySelectorAll(':scope > li > ul').forEach(submenu => {
      const sub = button_('tn-sub', '▾', 'Підменю');
      sub.setAttribute('aria-expanded', 'false');
      sub.addEventListener('click', () => sub.setAttribute('aria-expanded', submenu.parentElement.classList.toggle('tn-open')));
      submenu.before(sub);
    });

    const burger = button_('tn-burger', '☰', 'Меню');
    const close = button_('tn-close', '✕', 'Закрити меню');
    const backdrop = document.createElement('div');
    backdrop.className = 'tn-backdrop';

    const setDrawer = open => {
      menu.classList.toggle('tn-open', open);
      document.documentElement.classList.toggle('tn-drawer-open', open);
      burger.setAttribute('aria-expanded', open);
    };

    burger.setAttribute('aria-expanded', 'false');
    burger.addEventListener('click', () => setDrawer(true));
    close.addEventListener('click', () => setDrawer(false));
    backdrop.addEventListener('click', () => setDrawer(false));
    document.addEventListener('keydown', event => event.key === 'Escape' && setDrawer(false));

    const extra = (...nodes) => {
      const item = document.createElement('li');
      item.className = 'tn-extra';
      item.append(...nodes);
      return item;
    };

    const copies = selector => [...document.querySelectorAll(selector)].map(node => {
      const copy = node.cloneNode(true);
      copy.removeAttribute('id');
      return copy;
    });

    const membership = document.createElement('p');
    membership.textContent = document.querySelector('#EUA')?.textContent.trim() ?? '';

    menu.prepend(extra(close), extra(...copies('#ScheduleBtn, #MailServerBtn, #LangBar a')));
    menu.append(extra(...copies('#MailServer ul a'), membership));
    menu.before(burger);
    document.body.append(backdrop);
  }
  // #endregion

  // #region unavailable faculties
  const SHORT_NAMES = [
    ['інженерії машин', 'ФМТ'],
    ['прикладних інформаційних', 'ФПТ'],
    ['комп\'ютерно-інформаційних', 'ФІС'],
    ['економіки', 'ФЕМ'],
  ];

  document.querySelectorAll('#FacultiesFullList > li, #FacultiesList > li').forEach(item => {
    if (item.querySelector('a')) return;
    const name = item.textContent.trim();
    item.classList.add('tn-unavailable');
    item.dataset.short = SHORT_NAMES.find(([part]) => name.includes(part))?.[1] ?? name;
    item.title = `${name}: розклад поки недоступний`;
  });
  // #endregion

  // #region schedule page
  menu?.querySelectorAll(':scope > li > a').forEach(link => {
    const target = link.getAttribute('href');
    if (target && location.search.startsWith(target)) link.parentElement.classList.add('tn-current');
  });

  content?.querySelectorAll('ul').forEach(list => {
    const links = [...list.querySelectorAll(':scope > li > a')];
    if (links.length && !list.querySelector('a[href*="Saturday"]') && links.every(link => link.getAttribute('href')?.endsWith('.pdf'))) list.classList.add('tn-files');
  });

  const noticeLink = content?.querySelector(':scope > ul a[href*="Saturday"]');
  if (schedule && noticeLink) {
    const list = noticeLink.closest('ul');
    const text = list.previousElementSibling;
    const originals = [text?.previousElementSibling, text, list].filter(Boolean);

    const card = nodes => {
      const box = document.createElement('div');
      box.className = 'tn-card';
      box.append(...nodes);
      return box;
    };

    const quickLinks = [
      ['Дистанційне навчання', 'https://dl.tntu.edu.ua/'],
      ['Бібліотека', menu?.querySelector('#menu_library > a, a[href$="/library"]')?.href],
    ].filter(([, href]) => href).map(([label, href]) => {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = label;
      return link;
    });

    const heading = document.createElement('h3');
    heading.textContent = 'Швидкі посилання';

    const aside = document.createElement('aside');
    aside.className = 'tn-aside';
    aside.append(card(originals.map(node => node.cloneNode(true))), card([heading, ...quickLinks]));
    originals.forEach(node => node.classList.add('tn-moved'));
    content.classList.add('tn-with-aside');
    content.prepend(aside);
  }
  // #endregion

  // #region email signs
  document.querySelectorAll('img[alt="at"]').forEach(image => {
    const sign = document.createElement('span');
    sign.className = 'tn-at';
    sign.textContent = '@';
    image.after(sign);
    image.parentElement.classList.add('tn-email');
  });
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
