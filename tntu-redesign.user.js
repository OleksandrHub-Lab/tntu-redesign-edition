// ==UserScript==
// @name         ТНТУ: новий дизайн (неофіційний)
// @namespace    tntu-redesign
// @version      0.5.0
// @match        https://tntu.edu.ua/*
// @grant        none
// @run-at       document-end
// @downloadURL  https://raw.githubusercontent.com/OleksandrHub-Lab/tntu-redesign-edition/main/tntu-redesign.user.js
// @updateURL    https://raw.githubusercontent.com/OleksandrHub-Lab/tntu-redesign-edition/main/tntu-redesign.user.js
// ==/UserScript==

const style = document.createElement('style');
style.textContent = ".tn-toggle {\n  position: fixed;\n  left: 16px;\n  bottom: 16px;\n  z-index: 2147483647;\n  padding: 12px 20px;\n  border: 0;\n  border-radius: 999px;\n  background: #2857c3;\n  color: #fff;\n  font: 600 15px system-ui, sans-serif;\n  box-shadow: 0 6px 20px rgb(0 0 0 / .25);\n  cursor: pointer;\n}\n\n/* #region layout */\nhtml.tn-new body {\n  margin: 0 !important;\n  background: #f3f5f9 !important;\n  color: #000 !important;\n  font: 16px/1.55 system-ui, sans-serif !important;\n}\nhtml.tn-new .tn-wrap {\n  float: none !important;\n  width: auto !important;\n  min-width: 0 !important;\n  max-width: none !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  background: none !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\nhtml.tn-new .tn-wrap.tn-content {\n  display: flex !important;\n  flex-direction: column;\n  gap: 12px;\n  padding: 24px clamp(12px, 4vw, 48px) 80px !important;\n}\nhtml.tn-new .tn-content > * { order: 2; }\nhtml.tn-new .tn-content > .tn-schedule { order: 1; }\nhtml.tn-new h2, html.tn-new h3 {\n  margin: 8px 0 !important;\n  text-align: left !important;\n  color: #89ae1a !important;\n  font-family: system-ui, sans-serif !important;\n}\nhtml.tn-new, html.tn-new body { min-width: 0 !important; }\nhtml.tn-new #FooterBox, html.tn-new #FooterBox .Info {\n  width: auto !important;\n  max-width: 100% !important;\n  height: auto !important;\n}\nhtml.tn-new #Footer { min-width: 0 !important; }\nhtml.tn-new .tn-content { overflow-wrap: anywhere; }\nhtml.tn-new .tn-content img, html.tn-new .tn-content iframe {\n  max-width: 100%;\n  height: auto;\n}\n/* #endregion */\n\n/* #region navigation */\nhtml.tn-new .tn-header {\n  height: auto !important;\n  width: auto !important;\n  min-width: 0 !important;\n  background: #290000 !important;\n  padding: 0 0 8px !important;\n}\nhtml.tn-new .tn-header h1, html.tn-new .tn-header h5 { display: none !important; }\nhtml.tn-new .tn-header img { max-height: 48px; width: auto; }\nhtml.tn-new .tn-menu {\n  position: static !important;\n  display: flex !important;\n  flex-wrap: wrap;\n  gap: 4px;\n  width: auto !important;\n  height: auto !important;\n  justify-content: center;\n  margin: 8px 0 0 !important;\n  padding: 0 !important;\n  background: none !important;\n}\nhtml.tn-new .tn-menu > li {\n  float: none !important;\n  width: auto !important;\n  list-style: none !important;\n  background: none !important;\n}\nhtml.tn-new .tn-menu > li > a {\n  display: block;\n  padding: 8px 12px !important;\n  border-radius: 8px;\n  color: #fff !important;\n}\nhtml.tn-new .tn-menu > li > a:hover { background: rgb(255 255 255 / .15) !important; }\n/* #endregion */\n\n/* #region header */\nhtml.tn-new #Header {\n  position: relative;\n  height: auto !important;\n  background: #290000 !important;\n}\nhtml.tn-new #HeaderMain { padding: 0 !important; background: none !important; }\nhtml.tn-new #HeaderTitle {\n  display: grid !important;\n  grid-template-columns: auto 1fr auto;\n  align-content: center;\n  align-items: center;\n  column-gap: 20px;\n  box-sizing: border-box;\n  width: 100% !important;\n  max-width: none !important;\n  height: 124px !important;\n  margin: 0 !important;\n  padding: 0 400px 0 clamp(12px, 3vw, 48px) !important;\n  background: none !important;\n}\nhtml.tn-new #MainLogo {\n  grid-row: 1 / 3;\n  width: 84px !important;\n  height: auto !important;\n}\nhtml.tn-new #MainLogo img {\n  width: 100% !important;\n  height: auto !important;\n  max-height: none;\n}\nhtml.tn-new #HeaderMain #Title, html.tn-new #HeaderMain #EUA {\n  display: block !important;\n  position: static !important;\n  grid-column: 2;\n  width: auto !important;\n  height: auto !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  background: none !important;\n  color: #fff !important;\n  text-align: left !important;\n  text-indent: 0 !important;\n}\nhtml.tn-new #HeaderMain #Title {\n  grid-row: 1;\n  align-self: end;\n  font: 700 clamp(17px, 1.7vw, 28px)/1.25 system-ui, sans-serif !important;\n}\nhtml.tn-new #HeaderMain #EUA {\n  grid-row: 2;\n  align-self: start;\n  opacity: .7;\n  font: 400 14px/1.6 system-ui, sans-serif !important;\n}\nhtml.tn-new #Title span, html.tn-new #EUA span {\n  display: inline !important;\n  visibility: visible !important;\n  position: static !important;\n}\nhtml.tn-new #HeaderTitle::after {\n  content: \"\";\n  grid-column: 3;\n  grid-row: 1 / 3;\n  width: 99px;\n  height: 112px;\n  background: url(\"/skin/images/2025/header-tntu2025-bg.png\") -417px -40px / 529px auto no-repeat;\n  -webkit-mask-image: radial-gradient(closest-side, #000 70%, transparent);\n  mask-image: radial-gradient(closest-side, #000 70%, transparent);\n}\nhtml.tn-new #HeaderTop {\n  position: absolute;\n  z-index: 2;\n  top: 14px;\n  right: clamp(12px, 3vw, 48px);\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 8px;\n  width: auto !important;\n  height: auto !important;\n  margin: 0 !important;\n  padding: 0 !important;\n}\nhtml.tn-new #HeaderBtns {\n  float: none !important;\n  width: auto !important;\n  height: auto !important;\n  gap: 8px;\n  margin: 0 !important;\n}\nhtml.tn-new #HeaderBtns > * {\n  margin: 0 !important;\n  border-radius: 10px;\n  overflow: hidden;\n}\nhtml.tn-new #LangBar {\n  display: flex;\n  gap: 16px;\n  width: auto !important;\n  height: auto !important;\n  margin: 0 !important;\n  padding: 0 !important;\n}\nhtml.tn-new #LangBar li {\n  float: none !important;\n  margin: 0 !important;\n  list-style: none;\n}\nhtml.tn-new #LangBar a { color: #50a108 !important; }\nhtml.tn-new #HeaderMain #Menu {\n  justify-content: center;\n  margin: 0 !important;\n  padding: 6px 12px !important;\n  background: rgb(0 0 0 / .28) !important;\n}\nhtml.tn-new #Menu > li > a { border-radius: 8px; }\n/* #endregion */\n\n/* #region schedule */\nhtml.tn-new .tn-schedule ul { padding-left: 0 !important; list-style: none !important; }\nhtml.tn-new .tn-schedule li { list-style: none !important; }\nhtml.tn-new .tn-schedule a {\n  display: inline-block;\n  margin: 3px;\n  padding: 7px 12px;\n  border: 1px solid #d8deea;\n  border-radius: 10px;\n  background: #fff;\n  color: #2857c3 !important;\n  text-decoration: none !important;\n}\nhtml.tn-new .tn-schedule a:hover { border-color: #2857c3; }\nhtml.tn-new .tn-schedule dl { display: block !important; margin: 0 !important; }\nhtml.tn-new .tn-schedule dt {\n  float: none !important;\n  width: auto !important;\n  margin: 16px 0 6px !important;\n  text-align: left !important;\n  font-weight: 700;\n}\nhtml.tn-new .tn-schedule dd {\n  margin: 0 !important;\n  padding: 14px 16px !important;\n  border-radius: 14px;\n  background: #fff;\n  box-shadow: 0 2px 10px rgb(23 32 51 / .08);\n}\nhtml.tn-new .tn-schedule table {\n  width: 100% !important;\n  border-collapse: collapse;\n  background: #fff;\n}\nhtml.tn-new .tn-schedule th, html.tn-new .tn-schedule td {\n  padding: 10px !important;\n  border: 1px solid #d8deea !important;\n}\n/* #endregion */\n\n/* #region controls */\n.tn-burger, .tn-sub { display: none; }\nhtml.tn-new #HeaderBtns { display: flex; align-items: center; }\nhtml.tn-new #ScheduleBar, html.tn-new #MailServer { width: auto !important; }\nhtml.tn-new #HeaderBtns > * { overflow: visible; }\nhtml.tn-new #HeaderBtns a.HdrBtn {\n  display: flex;\n  box-sizing: border-box;\n  width: auto !important;\n  height: 44px;\n  margin: 0 !important;\n  padding: 0 20px;\n  border: 1px solid rgb(255 255 255 / .35);\n  border-radius: 8px;\n  background: none !important;\n  color: #fff !important;\n  font: 700 14px system-ui, sans-serif;\n  text-decoration: none;\n}\nhtml.tn-new #HeaderBtns a.HdrBtn > span { display: inline !important; padding: 0 !important; }\nhtml.tn-new #HeaderBtns a#ScheduleBtn {\n  border-color: #2857c3;\n  background: #2857c3 !important;\n}\nhtml.tn-new #HeaderBtns a.HdrBtn:hover { filter: brightness(1.2); }\nhtml.tn-new #LangBar a {\n  display: inline-block;\n  padding: 8px 4px;\n  font-size: 14px;\n}\n/* #endregion */\n\n/* #region dropdowns */\nhtml.tn-new #Menu ul, html.tn-new #MailServer ul {\n  box-sizing: border-box;\n  top: 100% !important;\n  width: 280px !important;\n  max-height: 70vh;\n  overflow-y: auto;\n  padding: 8px !important;\n  border: 1px solid #d8deea;\n  border-radius: 12px;\n  background: #fff !important;\n  box-shadow: 0 12px 32px rgb(0 0 0 / .2) !important;\n  list-style: none;\n}\nhtml.tn-new #MailServer ul { left: auto !important; right: 0; }\nhtml.tn-new #menu_services ul, html.tn-new #menu_misc ul { right: 0; }\nhtml.tn-new #Menu ul li, html.tn-new #MailServer ul li {\n  margin: 0 !important;\n  padding: 0 !important;\n  background: none !important;\n  list-style: none;\n}\nhtml.tn-new #Menu ul a, html.tn-new #MailServer ul a {\n  display: block;\n  padding: 8px 12px !important;\n  border-radius: 8px;\n  background: none !important;\n  color: #000 !important;\n  font: 400 14px/1.4 system-ui, sans-serif !important;\n  text-align: left;\n  text-decoration: none !important;\n}\nhtml.tn-new #Menu ul a:hover, html.tn-new #MailServer ul a:hover {\n  background: #f3f5f9 !important;\n  color: #2857c3 !important;\n}\n/* #endregion */\n\n/* #region content */\nhtml.tn-new .tn-content h2, html.tn-new .tn-content h3 { padding-left: 0 !important; }\nhtml.tn-new .tn-schedule ul {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(340px, 100%), 1fr));\n  gap: 8px;\n  margin: 0 !important;\n}\nhtml.tn-new .tn-schedule li { margin: 0 !important; }\nhtml.tn-new .tn-schedule li a {\n  display: flex;\n  align-items: center;\n  box-sizing: border-box;\n  height: 100%;\n  min-height: 44px;\n  margin: 0;\n}\nhtml.tn-new #SubHeaderBox, html.tn-new #QuickContacts { height: auto !important; }\n/* #endregion */\n\n/* #region adaptive */\n@media (min-width: 901px) and (max-width: 1280px) {\n  html.tn-new #HeaderMain #Menu {\n    gap: 0;\n    padding: 6px 4px !important;\n  }\n  html.tn-new #HeaderMain #Menu > li {\n    width: auto !important;\n    min-width: 0 !important;\n    margin: 0 !important;\n    padding: 0 !important;\n  }\n  html.tn-new #HeaderMain #Menu > li > a {\n    padding: 8px 4px !important;\n    font-size: 14px !important;\n    text-align: center;\n  }\n}\n\n@media (max-width: 900px) {\n  html.tn-new #HeaderTop {\n    position: static;\n    align-items: stretch;\n    padding: 8px 12px 0 !important;\n  }\n  html.tn-new #HeaderBtns { justify-content: flex-end; }\n  html.tn-new #LangBar { justify-content: flex-end; }\n  html.tn-new #HeaderTitle {\n    column-gap: 12px;\n    height: auto !important;\n    padding: 12px !important;\n  }\n  html.tn-new #HeaderTitle::after { display: none; }\n  html.tn-new #MainLogo { width: 56px !important; }\n  html.tn-new .tn-burger {\n    display: block;\n    width: 100%;\n    min-height: 44px;\n    border: 0;\n    background: rgb(0 0 0 / .28);\n    color: #fff;\n    font: 700 16px system-ui, sans-serif;\n  }\n  html.tn-new #HeaderMain #Menu { display: none !important; }\n  html.tn-new #HeaderMain #Menu.tn-open {\n    display: flex !important;\n    flex-direction: column;\n    flex-wrap: nowrap;\n  }\n  html.tn-new #Menu > li {\n    display: flex !important;\n    flex-wrap: wrap;\n    align-items: center;\n    text-align: left;\n  }\n  html.tn-new #HeaderMain #Menu > li {\n    box-sizing: border-box;\n    width: 100% !important;\n    max-width: none !important;\n    height: auto !important;\n  }\n  html.tn-new #HeaderMain #Menu > li > a br { display: none; }\n  html.tn-new #Menu > li > a {\n    flex: 1;\n    min-height: 44px;\n    box-sizing: border-box;\n    text-align: left;\n  }\n  html.tn-new .tn-sub {\n    display: block;\n    width: 44px;\n    height: 44px;\n    border: 0;\n    background: none;\n    color: #fff;\n    font-size: 18px;\n  }\n  html.tn-new #Menu > li > ul { display: none !important; }\n  html.tn-new #Menu > li.tn-open > ul {\n    display: block !important;\n    position: static !important;\n    width: 100% !important;\n    max-height: none;\n  }\n  html.tn-new #Menu ul a { min-height: 44px; box-sizing: border-box; }\n  html.tn-new #QuickContacts {\n    display: flex;\n    flex-wrap: wrap;\n    justify-content: center;\n    gap: 4px 12px;\n    padding: 8px 12px !important;\n  }\n  html.tn-new #QuickContacts li { float: none !important; margin: 0 !important; }\n  html.tn-new .tn-content table { display: block; overflow-x: auto; }\n}\n/* #endregion */\n";
document.head.append(style);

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
