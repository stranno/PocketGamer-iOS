(async () => {
  'use strict';
  if (!(await chrome.storage.local.get({enabled: true})).enabled) return;
  if (location.pathname !== '/ios/') return;
  const page = Number(new URLSearchParams(location.search).get('page') || 1);
  const url = n => '/ios/?page=' + n;
  const blocks = root => [...root.querySelectorAll('section[data-subject="ios"] a.content-block[href]')];
  const day = a => a.querySelector('time[datetime]')?.dateTime.slice(0, 10);
  const cards = blocks(document);
  const dates = cards.map(day).filter(Boolean).sort();
  if (!dates.length) return;
  const size = 10;
  const hasNext = root => !!root.querySelector('link[rel="next"], section[data-subject="ios"][data-next="true"]');
  const format = iso => iso.split('-').reverse().join('/');
  const clean = node => node?.textContent.trim().replace(/\s+/g, ' ') || '';
  const main = document.createElement('main');
  main.innerHTML = `
    <header>
      <a href="/ios/">Pocket Gamer · iOS</a>
      <nav></nav>
      <form><input type="date" required aria-label="Fecha de publicación"><button>Buscar fecha</button></form>
    </header>
    <div class="summary"><span role="status"></span> <button hidden>Reintentar</button></div>
    <div role="alert"></div><article></article><nav></nav>`;
  const status = main.querySelector('[role=status]');
  const list = main.querySelector('article');
  const form = main.querySelector('header > form');
  const input = form.querySelector('input');
  const message = main.querySelector('[role=alert]');
  const retry = main.querySelector('.summary button');
  const cache = new Map();
  let last = page - 1;
  let more = hasNext(document);
  let selected = '';
  for (const nav of main.querySelectorAll('nav')) {
    nav.innerHTML = `<a>← Recientes</a>
      <form action="/ios/"><input type="number" name="page" min="1" required aria-label="Página"><button>Ir</button></form>
      <a>Antiguos →</a>`;
    nav.querySelector('input').value = page;
    if (page > 1) nav.firstElementChild.href = url(Math.max(1, page - size));
  }

  function makeCard(card) {
    const img = card.querySelector('figure img');
    const title = clean(card.querySelector('h2')) || img?.alt;
    const link = new URL(card.getAttribute('href'), location.href);
    if (!title || link.origin !== location.origin) return;
    const row = document.createElement('div');
    row.className = 'card';
    row.innerHTML = '<div></div><small></small><strong><a draggable="false"></a></strong>';
    const headline = row.querySelector('a');
    headline.href = link;
    headline.textContent = title;
    // A drag ending inside the link can also produce a click in Chromium.
    let start;
    headline.addEventListener('mousedown', event => {
      start = {x: event.clientX, y: event.clientY};
    });
    headline.addEventListener('click', event => {
      const moved = start && (event.clientX !== start.x || event.clientY !== start.y);
      start = null;
      const selection = window.getSelection();
      if (event.detail && moved && selection && !selection.isCollapsed && selection.containsNode(headline, true)) {
        event.preventDefault();
      }
    });
    if (img) {
      const photo = new Image();
      photo.alt = '';
      photo.src = new URL(img.getAttribute('src'), location.href);
      row.firstChild.append(photo);
    }
    const type = clean(card.querySelector('.type'));
    const stars = [...card.querySelectorAll('.score img')];
    if (stars.length || /\breview(s)?\b/i.test(type)) {
      const badge = document.createElement('b');
      const values = stars.map(star => ({'Star on':1, 'Star half':0.5, 'Star off':0})[star.alt]);
      if (values.length && values.every(Number.isFinite)) {
        const score = values.reduce((a,b) => a+b, 0);
        const icons = document.createElement('span');
        icons.textContent = '★'.repeat(values.length);
        badge.append(icons);
        badge.style.setProperty('--score', 100 * score / values.length + '%');
        badge.setAttribute('aria-label', 'Reseña: ' + score + ' de ' + values.length);
        badge.title = badge.getAttribute('aria-label');
      } else {
        badge.textContent = '★ Review';
      }
      row.firstChild.append(badge);
    }
    row.dataset.day = day(card) || '';
    row.classList.toggle('hit', !!selected && row.dataset.day === selected);
    row.querySelector('small').textContent = [day(card) && format(day(card)), type].filter(Boolean).join(' · ');
    return row;
  }

  function appendPage(n, items) {
    const section = document.createElement('section');
    const rows = items.map(makeCard).filter(Boolean);
    if (!rows.length) return false;
    section.setAttribute('aria-label', 'Página ' + n);
    section.append(...rows);
    list.append(section);
    last = n;
    cache.set(n, items.map(day).filter(Boolean).sort()[0]);
    return true;
  }
  if (!appendPage(page, cards)) return;
  const style = document.createElement('style');
  style.textContent = `
    :root{color-scheme:light dark;--accent:light-dark(#0063ab,#80cbff);--line:light-dark(#dae2eb,#394450)}
    body{margin:0;font:16px/1.4 system-ui;background:Canvas;color:CanvasText}
    main{max-width:2000px;margin:auto;padding:0 12px 30px}
    header,nav,form{display:flex;align-items:center;justify-content:center;gap:8px}
    header,nav{flex-wrap:wrap;padding:10px 0}
    header{position:sticky;top:0;background:Canvas;border-bottom:1px solid var(--line);justify-content:space-around}
    a{color:var(--accent);text-decoration:none;font-weight:650}
    a:not([href]){opacity:.42}
    a[href]:hover{text-decoration:underline}
    button,input{font:inherit;border:1px solid var(--line);border-radius:6px;padding:5px}
    button{background:#0868ad;color:white;padding-inline:11px;cursor:pointer}
    input[type=number]{width:5em}
    header{z-index:2;padding:0}
    .summary,[role=alert]{text-align:center;font-size:14px;line-height:2}
    section{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px}
    section+section:before{content:attr(aria-label);grid-column:1/-1;border-top:1px solid var(--line);
      padding-top:10px;margin-top:16px;font-weight:bold;color:var(--accent)}
    .card{scroll-margin-top:160px;font-size:14px;line-height:1.22;
      border-radius:7px;overflow:hidden;background:color-mix(in srgb,CanvasText 4%,Canvas)}
    .card:focus-within,.card.hit{outline:2px solid var(--accent)}
    .card.hit{background:color-mix(in srgb,var(--accent) 18%,Canvas)}
    .card a{color:inherit;user-select:text;-webkit-user-drag:none}
    .card div{position:relative;background:#141e2a;height:clamp(84px,11vh,150px)}
    img{width:100%;height:100%;object-fit:contain;display:block}
    b{position:absolute;left:5px;bottom:5px;border-radius:4px;padding:1px 5px;
      background:#101827;color:#ffcf39;font:700 17px/1.3 system-ui}
    b span{background:linear-gradient(to right,#ffcf39 var(--score),#8792a3 var(--score));background-clip:text;
      color:transparent}
    small,strong{display:block;margin:4px 7px;overflow-wrap:anywhere}
    small{color:var(--accent);font-size:12px}
    strong{margin-bottom:7px}
    @media(min-width:1650px){section{grid-template-columns:repeat(8,minmax(0,1fr))}}
    @media(max-width:1150px){section{grid-template-columns:repeat(5,minmax(0,1fr))}}
    @media(max-width:940px){section{grid-template-columns:repeat(4,minmax(0,1fr))}}
    @media(max-width:740px){section{grid-template-columns:repeat(3,minmax(0,1fr))}header{position:static}}
    @media(max-width:540px){section{grid-template-columns:repeat(2,minmax(0,1fr))}body{font-size:14px}}
  `;
  const meta = document.createElement('meta');
  meta.name = 'viewport';
  meta.content = 'width=device-width, initial-scale=1';
  document.head.replaceChildren(meta, style);
  document.title = 'iOS · Página ' + page + ' | Pocket Gamer';
  document.body = document.createElement('body');
  document.body.append(main);

  async function getPage(n) {
    const response = await fetch(url(n), {signal: AbortSignal.timeout(12000)});
    if (response.status === 404) return null;
    if (!response.ok) throw Error();
    const template = document.createElement('template');
    template.innerHTML = await response.text();
    const items = blocks(template.content);
    if (!items.some(day)) throw Error();
    return {items, next:hasNext(template.content)};
  }

  function progress(detail = '') {
    status.textContent = 'Páginas ' + page + '–' + last + ' · ' +
      list.querySelectorAll('.card').length + ' artículos' + detail;
  }

  async function loadBatch() {
    retry.hidden = true;
    const links = main.querySelectorAll('nav a:last-child');
    for (const link of links) link.removeAttribute('href');
    try {
      while (more && last < page + size - 1) {
        progress(' · Cargando ' + (last + 1) + '…');
        const result = await getPage(last + 1);
        if (!result) {
          more = false;
          break;
        }
        if (!appendPage(last + 1, result.items)) throw Error();
        more = result.next;
      }
      progress(more ? '' : ' · Fin del archivo');
    } catch {
      progress(' · Error al cargar ' + (last + 1));
      retry.hidden = false;
    }
    if (more) for (const link of links) link.href = url(last + 1);
  }
  retry.onclick = loadBatch;
  loadBatch();

  async function oldest(n) {
    if (cache.has(n)) return cache.get(n);
    message.textContent = 'Consultando la página ' + n + '…';
    const result = await getPage(n);
    const date = result ? result.items.map(day).filter(Boolean).sort()[0] : null;
    cache.set(n, date);
    return date;
  }
  function mark(date) {
    selected = input.value = date;
    let first;
    for (const row of list.querySelectorAll('.card')) {
      if (row.classList.toggle('hit', row.dataset.day === date)) first ||= row;
    }
    message.textContent = first ? '' : 'Sin coincidencia exacta. Página cercana a ' + format(date);
    first?.scrollIntoView({block:'center'});
  }
  const requested = new URLSearchParams(location.hash.slice(1)).get('fecha');
  if (/^\d{4}-\d{2}-\d{2}$/.test(requested)) mark(requested);
  form.onsubmit = async event => {
    event.preventDefault();
    const date = input.value;
    if (input.disabled) return;
    input.disabled = form.querySelector('button').disabled = true;
    try {
      let lo = 1, hi = 2048;
      while ((await oldest(hi)) > date) {
        lo = hi + 1;
        hi *= 2;
        if (hi > 65536) throw Error();
      }
      while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if ((await oldest(mid)) > date) lo = mid + 1;
        else hi = mid;
      }
      if (!(await oldest(lo))) lo--;
      if (lo < 1) throw Error();
      if (lo !== page) location.assign(url(lo) + '#fecha=' + date);
      else {
        history.replaceState(null, '', '#fecha=' + date);
        mark(date);
      }
    } catch {
      message.textContent = 'No se pudo consultar el archivo. Prueba de nuevo o navega por página.';
    } finally {
      input.disabled = form.querySelector('button').disabled = false;
    }
  };
})();
