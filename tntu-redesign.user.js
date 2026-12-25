// ==UserScript==
// @name         ТНТУ: новий дизайн (неофіційний)
// @namespace    tntu-redesign
// @version      0.2.0
// @match        https://tntu.edu.ua/*
// @grant        none
// @run-at       document-end
// @downloadURL  https://raw.githubusercontent.com/OleksandrHub-Lab/tntu-redesign-edition/main/tntu-redesign.user.js
// @updateURL    https://raw.githubusercontent.com/OleksandrHub-Lab/tntu-redesign-edition/main/tntu-redesign.user.js
// ==/UserScript==

const style = document.createElement('style');
style.textContent = ".tn-toggle {\n  position: fixed;\n  left: 16px;\n  bottom: 16px;\n  z-index: 2147483647;\n  padding: 12px 20px;\n  border: 0;\n  border-radius: 999px;\n  background: #1d4ed8;\n  color: #fff;\n  font: 600 15px system-ui, sans-serif;\n  box-shadow: 0 6px 20px rgb(0 0 0 / .25);\n  cursor: pointer;\n}\n\n/* #region layout */\nhtml.tn-new body {\n  margin: 0 !important;\n  background: #f3f5f9 !important;\n  color: #172033 !important;\n  font: 16px/1.55 system-ui, sans-serif !important;\n}\nhtml.tn-new .tn-wrap {\n  float: none !important;\n  width: auto !important;\n  min-width: 0 !important;\n  max-width: none !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  background: none !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\nhtml.tn-new .tn-wrap.tn-content {\n  display: flex !important;\n  flex-direction: column;\n  gap: 12px;\n  padding: 24px clamp(12px, 4vw, 48px) 80px !important;\n}\nhtml.tn-new .tn-content > * { order: 2; }\nhtml.tn-new .tn-content > .tn-schedule { order: 1; }\nhtml.tn-new h2, html.tn-new h3 {\n  margin: 8px 0 !important;\n  text-align: left !important;\n  color: #172033 !important;\n  font-family: system-ui, sans-serif !important;\n}\nhtml.tn-new, html.tn-new body { min-width: 0 !important; }\nhtml.tn-new #Header {\n  height: auto !important;\n  background: #290000 !important;\n}\nhtml.tn-new #HeaderTitle {\n  position: relative;\n  width: 100% !important;\n  max-width: 1180px;\n  height: auto !important;\n  aspect-ratio: 1180 / 360;\n  margin: 0 auto !important;\n  background: url(\"/skin/images/2025/header-tntu2025-bg.png\") center top / cover no-repeat;\n}\nhtml.tn-new #MainLogo {\n  position: absolute;\n  left: 2%;\n  top: 10%;\n  width: 16% !important;\n  height: auto !important;\n}\nhtml.tn-new #MainLogo img {\n  width: 100% !important;\n  height: auto !important;\n  max-height: none;\n}\nhtml.tn-new .tn-header #Title {\n  display: block !important;\n  position: absolute;\n  right: 3%;\n  top: 5%;\n  width: 70% !important;\n  height: auto !important;\n  aspect-ratio: 826 / 41;\n  margin: 0 !important;\n  background-size: contain !important;\n  background-repeat: no-repeat !important;\n  background-position: right center !important;\n}\nhtml.tn-new #HeaderTop, html.tn-new #FooterBox, html.tn-new #FooterBox .Info {\n  width: auto !important;\n  max-width: 100% !important;\n  height: auto !important;\n}\nhtml.tn-new #HeaderBtns {\n  float: none !important;\n  width: auto !important;\n  height: auto !important;\n  flex-wrap: wrap !important;\n}\nhtml.tn-new #HeaderTop {\n  box-sizing: border-box !important;\n  margin: 0 !important;\n  padding: 0 8px !important;\n}\nhtml.tn-new #HeaderBtns, html.tn-new #MailServerBtn { margin: 0 !important; }\nhtml.tn-new #Footer { min-width: 0 !important; }\nhtml.tn-new .tn-content { overflow-wrap: anywhere; }\nhtml.tn-new .tn-content img, html.tn-new .tn-content iframe {\n  max-width: 100%;\n  height: auto;\n}\n/* #endregion */\n\n/* #region navigation */\nhtml.tn-new .tn-header {\n  height: auto !important;\n  width: auto !important;\n  min-width: 0 !important;\n  background: #290000 !important;\n  padding: 0 0 8px !important;\n}\nhtml.tn-new .tn-header h1, html.tn-new .tn-header h5 { display: none !important; }\nhtml.tn-new .tn-header img { max-height: 48px; width: auto; }\nhtml.tn-new .tn-menu {\n  position: static !important;\n  display: flex !important;\n  flex-wrap: wrap;\n  gap: 4px;\n  width: auto !important;\n  height: auto !important;\n  justify-content: center;\n  margin: 8px 0 0 !important;\n  padding: 0 !important;\n  background: none !important;\n}\nhtml.tn-new .tn-menu > li {\n  float: none !important;\n  width: auto !important;\n  list-style: none !important;\n  background: none !important;\n}\nhtml.tn-new .tn-menu > li > a {\n  display: block;\n  padding: 8px 12px !important;\n  border-radius: 8px;\n  color: #fff !important;\n}\nhtml.tn-new .tn-menu > li > a:hover { background: rgb(255 255 255 / .15) !important; }\n/* #endregion */\n\n/* #region schedule */\nhtml.tn-new .tn-schedule ul { padding-left: 0 !important; list-style: none !important; }\nhtml.tn-new .tn-schedule li { list-style: none !important; }\nhtml.tn-new .tn-schedule a {\n  display: inline-block;\n  margin: 3px;\n  padding: 7px 12px;\n  border: 1px solid #d8deea;\n  border-radius: 10px;\n  background: #fff;\n  color: #1d4ed8 !important;\n  text-decoration: none !important;\n}\nhtml.tn-new .tn-schedule a:hover { border-color: #1d4ed8; }\nhtml.tn-new .tn-schedule dl { display: block !important; margin: 0 !important; }\nhtml.tn-new .tn-schedule dt {\n  float: none !important;\n  width: auto !important;\n  margin: 16px 0 6px !important;\n  text-align: left !important;\n  font-weight: 700;\n}\nhtml.tn-new .tn-schedule dd {\n  margin: 0 !important;\n  padding: 14px 16px !important;\n  border-radius: 14px;\n  background: #fff;\n  box-shadow: 0 2px 10px rgb(23 32 51 / .08);\n}\nhtml.tn-new .tn-schedule table {\n  width: 100% !important;\n  border-collapse: collapse;\n  background: #fff;\n}\nhtml.tn-new .tn-schedule th, html.tn-new .tn-schedule td {\n  padding: 10px !important;\n  border: 1px solid #d8deea !important;\n}\n/* #endregion */\n";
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
