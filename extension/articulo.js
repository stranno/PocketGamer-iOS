(async () => {
  'use strict';
  if (!(await chrome.storage.local.get({enabled: true})).enabled) return;
  const url = new URL(location.href);
  // Match the header rule. Leave URLs with query strings unchanged.
  if (url.search || !/^\/[^/]+\/[^/]+\/$/.test(url.pathname)) return;
  const root = document.querySelector('.article-container .view-area.article');
  const body = root?.querySelector('.body-copy');
  const heading = root?.querySelector('h1');
  if (!heading || !body || !body.textContent.trim()) return;
  const original = new URL(url);
  original.searchParams.set('page', '1');

  const text = node => node?.textContent.trim().replace(/\s+/g, ' ') || '';
  function element(tag, value = '') {
    const node = document.createElement(tag);
    node.textContent = value;
    return node;
  }
  function link(label, href) {
    const a = element('a', label);
    a.href = href;
    return a;
  }
  function web(value) {
    if (!value) return null;
    try {
      const target = new URL(value, location.href);
      if (['http:', 'https:'].includes(target.protocol)) return target.href;
    } catch { /* Ignore malformed archive links. */ }
    return null;
  }

  // Keep editorial content and discard site event handlers and styles.
  const allowed = new Set('p h2 h3 h4 h5 h6 blockquote em i b strong u s del sup sub br hr ul ol li figure figcaption pre code table thead tbody tr th td details summary'.split(' '));
  function copy(node, parent) {
    if (node.nodeType === Node.TEXT_NODE) {
      parent.append(node.data);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.matches(
      'script,style,noscript,svg,form,button,object,embed,aside,.share,.author-box,.get-button,.main-list-enter-button,.ytsb-text,.ytsb-button,[class*="item-pos-"],.item-unit'
    )) return;
    if (node.matches('iframe,.fullWidthVideo')) {
      const src = web(node.getAttribute('src') || node.querySelector('[data-src]')?.dataset.src);
      if (src) parent.append(link('Ver vídeo ↗', src.replace(/^https:\/\/www\.youtube\.com\/embed\//, 'https://www.youtube.com/watch?v=')));
      return;
    }
    if (node.matches('img')) {
      const src = web(node.getAttribute('src') || node.dataset.src);
      if (!src) return;
      const image = new Image();
      image.alt = node.alt;
      image.src = src;
      image.loading = 'lazy';
      parent.append(image);
      return;
    }
    const href = node.matches('a') && web(node.getAttribute('href'));
    const part = href ? link('', href) : allowed.has(node.localName)
      ? element(node.localName) : document.createDocumentFragment();
    for (const child of node.childNodes) copy(child, part);
    parent.append(part);
  }

  const main = element('main');
  const nav = element('nav');
  const from = document.referrer && new URL(document.referrer);
  const archive = from && from.origin === url.origin && from.pathname === '/ios/' ? from.href : '/ios/';
  nav.append(link('← Archivo iOS', archive), link('Ver original ↗', original));
  const top = element('header');
  const date = root.querySelector('time[datetime]')?.dateTime.slice(0, 10);
  const by = text(root.querySelector('.byline')).replace(/^By /i, '');
  const platforms = [...root.querySelectorAll('.info .formats a')].map(text);
  top.append(element('small', [text(root.querySelector('.etype')), date?.split('-').reverse().join('/'),
    by, ...new Set(platforms)].filter(Boolean).join(' · ')));
  top.append(element('h1', text(heading)));
  const strap = text(root.querySelector('.strap'));
  if (strap) top.append(element('p', strap));
  const values = [...root.querySelectorAll('.score img')].map(img =>
    ({'Star on':1, 'Star half':0.5, 'Star off':0})[img.alt]);
  if (values.length && values.every(Number.isFinite)) {
    const total = values.reduce((a,b) => a+b, 0);
    const score = element('strong', '★'.repeat(values.length));
    score.style.setProperty('--score', 100 * total / values.length + '%');
    const badge = element('span');
    badge.append(score, ' ' + total.toLocaleString('es') + '/' + values.length);
    top.append(badge);
  }
  const id = root.querySelector('.get-button[data-ios]')?.dataset.ios;
  if (/^\d+$/.test(id)) top.append(link('App Store · ' + id, 'https://apps.apple.com/app/id' + id));

  main.append(nav, top);
  const lead = root.querySelector('figure.lead');
  if (lead) copy(lead, main);
  const content = element('article');
  copy(body, content);
  for (const entry of root.querySelectorAll('.list-entry')) {
    if (body.contains(entry)) continue;
    const title = text(entry.querySelector('h2'));
    if (title) content.append(element('h2', title));
    const details = entry.querySelector('.list-body');
    if (details) copy(details, content);
  }
  main.append(content);
  const verdict = text(root.querySelector('.sum-up .body'));
  if (verdict) main.append(element('h2', 'Veredicto'), element('blockquote', verdict));
  main.append(nav.cloneNode(true));

  const css = element('style', `
    :root{color-scheme:light dark;--accent:light-dark(#0063ab,#80cbff);--line:light-dark(#dce4ec,#394450)}
    body{margin:0;background:Canvas;color:CanvasText;font:18px/1.65 system-ui}
    main{max-width:760px;margin:auto;padding:0 20px;overflow-wrap:anywhere}
    nav{display:flex;justify-content:space-between;padding:14px 0;border-block:1px solid var(--line)}
    a,small{color:var(--accent)}
    nav,header{font-size:16px}
    nav a,header a{font-weight:650;text-decoration:none}
    a:hover{text-decoration:underline}
    header{margin:22px 0}
    header span{display:inline-block;background:#101827;color:white;border-radius:6px;padding:2px 9px;margin-right:14px}
    header strong{font-size:20px;background:linear-gradient(to right,#ffcf39 var(--score),#8792a3 var(--score));background-clip:text;color:transparent}
    small{font-size:14px;font-weight:600}
    h1,h2,h3{line-height:1.16;text-wrap:balance}
    h1{font-size:clamp(28px,5vw,41px);margin:8px 0 14px}
    h2,nav:last-child{clear:both}
    figure{margin:16px 0}
    main>figure{float:right;max-width:43%;margin:5px 0 14px 24px}
    img{display:block;max-width:100%;height:auto;border-radius:8px;margin:auto}
    table,pre{display:block;overflow:auto}
    blockquote{margin:18px 0;padding:14px 20px;border-left:4px solid var(--accent);background:color-mix(in srgb,var(--accent) 8%,Canvas)}
    @media(max-width:600px){main>figure{float:none;max-width:100%;margin:12px auto}body{font-size:16px}}
  `);
  const viewport = element('meta');
  viewport.name = 'viewport';
  viewport.content = 'width=device-width, initial-scale=1';
  document.head.replaceChildren(viewport, css, element('title', text(heading) + ' | Pocket Gamer'));
  document.body = element('body');
  document.body.append(main);
})();
