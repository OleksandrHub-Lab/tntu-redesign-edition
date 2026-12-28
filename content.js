(() => {
  const KEY = 'tntu-redesign';

  // #region markup
  const headings = [...document.querySelectorAll('h2')];
  const schedule = headings.find(h => h.textContent.trim().startsWith('Розклади занять'))?.parentElement;
  const content = schedule?.parentElement ?? document.querySelector('#Content') ?? document.querySelector('#Page');

  for (let node = content; node && node !== document.body; node = node.parentElement) {
    node.classList.add('tn-wrap');
  }
  content?.classList.add('tn-content');
  schedule?.classList.add('tn-schedule');

  const menu = document.querySelector('#Menu') ?? [...document.querySelectorAll('ul')]
    .find(ul => ul.querySelector(':scope > li > a[href="?p=uk/main"], :scope > li > a[href="?p=en/main"]'));
  menu?.classList.add('tn-menu');
  menu?.parentElement.classList.add('tn-header');
  // #endregion

  // #region home page
  const news = document.querySelector('#Page > #News');

  if (news) {
    news.parentElement.classList.add('tn-home');
    document.querySelector('#Page > div > div > #SocialNets')?.closest('#Page > div')?.classList.add('tn-tools');
    document.querySelector('#BannerBlockR')?.parentElement.classList.add('tn-banners');
    news.querySelectorAll('.NewsCol .NewsList').forEach(list => [...list.children].forEach((item, row) => {
      item.style.order = row;
    }));
    document.body.insertAdjacentHTML('beforeend', `
      <svg width="0" height="0" aria-hidden="true" style="position: absolute">
        <filter id="tn-duotone" color-interpolation-filters="sRGB">
          <feColorMatrix type="saturate" values="0"/>
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.18 0.54 1"/>
            <feFuncG type="table" tableValues="0.08 0.08 1"/>
            <feFuncB type="table" tableValues="0.04 0.22 1"/>
          </feComponentTransfer>
        </filter>
      </svg>`);
  }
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

  // #region site map
  const siteMap = document.querySelector('#SiteMap > ul');

  if (siteMap) {
    const BIG_GROUP_LINKS = 30;
    const MAX_RESULTS = 120;
    const element = (tag, className, ...children) => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      node.append(...children);
      return node;
    };
    const normalize = text => text.toLocaleLowerCase('uk').replace(/[’ʼ`]/g, "'").replace(/\s+/g, ' ').trim();

    const read = list => [...list.children].reduce((nodes, child) => {
      if (child.tagName === 'LI') {
        const link = child.querySelector(':scope > a');
        nodes.push({
          link,
          label: (link ?? child.firstChild)?.textContent.trim() ?? '',
          children: [...child.querySelectorAll(':scope > ul')].flatMap(read),
        });
      } else if (child.tagName === 'UL') {
        (nodes.at(-1)?.children ?? nodes).push(...read(child));
      }
      return nodes;
    }, []);

    const count = node => node.children.reduce((total, child) => total + 1 + count(child), 0);
    const title = node => node.link ? node.link.cloneNode(true) : element('span', '', node.label);
    const nestedList = nodes => element('ul', '', ...nodes.map(node =>
      element('li', '', title(node), ...(node.children.length ? [nestedList(node.children)] : []))));

    const block = (nodes, depth, anchors) => {
      const heading = `h${Math.min(depth, 6)}`;
      const leaves = nodes.filter(node => !node.children.length);
      const small = nodes.filter(node => node.children.length && count(node) <= BIG_GROUP_LINKS);
      const big = nodes.filter(node => count(node) > BIG_GROUP_LINKS);
      const parts = [];

      if (leaves.length) parts.push(element('ul', 'tn-map-links', ...leaves.map(node => element('li', '', title(node)))));
      if (small.length) parts.push(element('div', 'tn-map-tiles', ...small.map(node =>
        element('article', 'tn-map-tile', element(heading, '', title(node)), nestedList(node.children)))));

      big.forEach(node => {
        const group = element('section', 'tn-map-group', element(heading, '', title(node)));
        anchors.push({ label: node.label, group });
        group.append(...block(node.children, depth + 1, anchors));
        parts.push(group);
      });
      return parts;
    };

    const roots = read(siteMap);
    const sections = roots.filter(node => node.children.length);
    const singles = roots.filter(node => !node.children.length);

    const index = [];
    const collect = (nodes, path) => nodes.forEach(node => {
      index.push({ node, path: path.join(' › '), label: normalize(node.label), full: normalize([...path, node.label].join(' ')) });
      collect(node.children, [...path, node.label]);
    });
    collect(roots, []);

    const panels = sections.map(section => {
      const anchors = [];
      const body = block(section.children, 3, anchors);
      const panel = element('section', 'tn-map-panel', element('h2', '', title(section)));

      if (anchors.length > 1) panel.append(element('nav', 'tn-map-jumps', ...anchors.map(({ label, group }) => {
        const jump = button_('tn-map-jump', label, `Перейти до: ${label}`);
        jump.addEventListener('click', () => group.scrollIntoView({ behavior: 'smooth', block: 'start' }));
        return jump;
      })));

      panel.append(...body);
      return panel;
    });

    const tabs = sections.map((section, position) => {
      const tab = button_('tn-map-tab', '', section.label);
      tab.append(element('span', '', section.label), element('small', '', String(count(section))));
      tab.addEventListener('click', () => {
        search.value = '';
        show(position);
      });
      return tab;
    });

    let active = 0;
    const results = element('section', 'tn-map-panel');

    const show = position => {
      active = position;
      results.hidden = true;
      panels.forEach((panel, i) => panel.hidden = i !== position);
      tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', i === position));
    };

    const find = () => {
      const query = normalize(search.value);
      if (!query) return show(active);

      const words = query.split(' ');
      const found = index.filter(entry => words.every(word => entry.full.includes(word)) && words.some(word => entry.label.includes(word)));
      const note = found.length > MAX_RESULTS ? `Показано ${MAX_RESULTS} з ${found.length}. Уточніть запит.` : `Знайдено: ${found.length}`;

      panels.forEach(panel => panel.hidden = true);
      tabs.forEach(tab => tab.setAttribute('aria-pressed', 'false'));
      results.hidden = false;
      results.replaceChildren(
        element('h2', '', found.length ? 'Результати пошуку' : 'Нічого не знайдено'),
        element('p', 'tn-map-note', note),
        element('ul', 'tn-map-results', ...found.slice(0, MAX_RESULTS).map(({ node, path }) =>
          element('li', '', title(node), element('small', '', path || 'Головне меню')))),
      );
    };

    const search = element('input', 'tn-map-search');
    search.type = 'search';
    search.placeholder = 'Що шукаєте? Кафедра, бібліотека, гуртожиток…';
    search.setAttribute('aria-label', 'Пошук по мапі сайту');
    search.addEventListener('input', find);

    const hero = element('div', 'tn-map-hero',
      element('h1', '', 'Мапа сайту'),
      element('p', '', `Сторінок у каталозі: ${index.length}`),
      search);

    const side = element('aside', 'tn-map-side',
      element('nav', 'tn-map-tabs', ...tabs),
      element('ul', 'tn-map-singles', ...singles.map(node => element('li', '', title(node)))));

    const heading = siteMap.parentElement.previousElementSibling;
    if (heading?.tagName === 'H2') heading.classList.add('tn-moved');

    siteMap.parentElement.after(element('div', 'tn-map', hero,
      element('div', 'tn-map-body', side, element('div', 'tn-map-main', results, ...panels))));
    show(0);
  }
  // #endregion

  // #region credits
  document.querySelector('#Design')?.insertAdjacentHTML('beforeend', `
    <span class="tn-credits">, redesign by <a href="https://github.com/OleksandrHub" target="_blank" rel="noopener">Oleksandr Klishch</a>
    &amp; <a href="https://claude.ai" target="_blank" rel="noopener">Claude</a></span>`);
  // #endregion

  // #region partners
  const partners = document.querySelector('#BannersBlock > div:last-child');

  if (partners && document.querySelector('#BannersBlock iframe[src*="facebook"]')) {
    partners.insertAdjacentHTML('beforeend', `
      <a class="tn-fb" href="https://www.facebook.com/tntu.ip" target="_blank" rel="noopener">
        <img src="images/icon-fb.png" alt=""><span>Facebook ТНТУ</span>
      </a>`);
  }
  // #endregion

  // #region footer map
  const footerMap = document.querySelector('#TNTU > #SiteMap .FeedBox');

  if (footerMap) {
    const parts = [...footerMap.querySelectorAll('li.Part')];
    const tabs = document.createElement('div');
    tabs.className = 'tn-foot-tabs';

    const select = index => parts.forEach((part, i) => {
      part.classList.toggle('tn-active', i === index);
      tabs.children[i].setAttribute('aria-pressed', i === index);
    });

    parts.forEach((part, index) => {
      const heading = part.querySelector('h2');
      const tab = button_('tn-foot-tab', '', `Розділ: ${heading.textContent.trim()}`);
      tab.append(...[...(heading.querySelector('a') ?? heading).childNodes].map(node => node.cloneNode(true)));
      tab.addEventListener('click', () => select(index));
      tabs.append(tab);
    });

    footerMap.prepend(tabs);
    select(0);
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
