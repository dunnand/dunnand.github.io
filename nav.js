/*!
 * WCYT Shared Navigation
 * Include via <script src="/nav.js"></script> before </body>
 * Injects the full site nav and hides any existing Squarespace header.
 */
(function () {
  /* ── CSS ────────────────────────────────────────────────────────────── */
  const css = `
    :root {
      --nav-bg:      #000000;
      --nav-border:  #262626;
      --nav-drop:    #0a0a0a;
      --nav-drop-b:  #2a2a2a;
      --nav-text:    #ffffff;
      --nav-muted:   #b4b4b4;
      --nav-font:    'Space Grotesk', sans-serif;
    }
    #wcyt-nav {
      position: sticky; top: 0; z-index: 9999;
      background: rgba(0,0,0,.92); backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--nav-border);
      height: 92px; display: flex; align-items: center; gap: 28px;
      padding: 0 32px; font-family: var(--nav-font);
    }
    #wcyt-nav .wn-logo img { height: 78px; display: block; }
    #wcyt-nav .wn-brand {
      display: flex; flex-direction: column; gap: 4px;
      padding-left: 28px; border-left: 1px solid var(--nav-border);
      text-decoration: none; color: #fff; white-space: nowrap; flex: none;
    }
    #wcyt-nav .wn-brand b { font-size: 34px; font-weight: 700; letter-spacing: -.03em; line-height: 1; }
    #wcyt-nav .wn-brand span { font-size: 14px; font-weight: 500; color: #e2e2e2; }
    #wcyt-nav .wn-links { display: flex; align-items: center; gap: 2px; list-style: none; margin: 0; padding: 0; }
    #wcyt-nav .wn-links a, #wcyt-nav .wn-links button {
      font-family: var(--nav-font); font-size: 14px; font-weight: 600; letter-spacing: .02em;
      color: var(--nav-muted); background: none; border: none; cursor: pointer;
      padding: 8px 12px; border-radius: 6px; text-decoration: none;
      display: flex; align-items: center; gap: 4px; transition: color .2s; white-space: nowrap;
    }
    #wcyt-nav .wn-links a:hover, #wcyt-nav .wn-links button:hover { color: #fff; }
    #wcyt-nav .wn-folder { position: relative; }
    #wcyt-nav .wn-folder-btn svg { width: 12px; height: 12px; transition: transform .2s; flex-shrink: 0; }
    #wcyt-nav .wn-folder.open .wn-folder-btn svg { transform: rotate(180deg); }
    #wcyt-nav .wn-folder-menu {
      display: none; position: absolute; top: calc(100% + 8px); left: 0;
      background: var(--nav-drop); border: 1px solid var(--nav-drop-b);
      border-radius: 10px; padding: 6px; min-width: 170px; box-shadow: 0 8px 24px rgba(0,0,0,.6);
    }
    #wcyt-nav .wn-folder.open .wn-folder-menu { display: block; }
    #wcyt-nav .wn-folder-menu a { display: block; font-size: 13px; font-weight: 500; color: var(--nav-muted); padding: 8px 12px; border-radius: 6px; text-decoration: none; }
    #wcyt-nav .wn-folder-menu a:hover { color: #fff; background: rgba(255,255,255,.08); }

    #wcyt-sticky { display: none !important; }
    /* mini player */
    #wcyt-nav .wn-np {
      margin-left: auto; display: flex; align-items: center; gap: 12px; flex: none;
      background: none; border: none; border-radius: 0;
      padding: 6px 0; max-width: 360px; min-width: 0;
    }
    #wcyt-nav .wn-np-art { width: 44px; height: 44px; border-radius: 4px; flex: none; background: linear-gradient(135deg,#444,#161616) center/cover; }
    #wcyt-nav .wn-np-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
    #wcyt-nav .wn-np-live { font-family: 'Space Mono', monospace; font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: #bbb; display: flex; align-items: center; gap: 6px; white-space: nowrap; }
    #wcyt-nav .wn-np-live i { width: 6px; height: 6px; border-radius: 50%; background: #fff; display: inline-block; }
    #wcyt-nav .wn-np.playing .wn-np-live i { animation: wnpulse 1.4s infinite; }
    @keyframes wnpulse { 50% { opacity: .25; } }
    #wcyt-nav .wn-np-song { font-size: 13px; color: #aaa; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 220px; }
    #wcyt-nav .wn-np-song b { color: #fff; font-weight: 600; }
    #wcyt-nav .wn-np-btn { width: 44px; height: 44px; border-radius: 50%; border: none; background: #fff; color: #000; display: grid; place-items: center; cursor: pointer; flex: none; }
    #wcyt-nav .wn-np-btn svg { width: 18px; height: 18px; fill: #000; }
    #wcyt-nav .wn-np-btn .i-pause { display: none; }
    #wcyt-nav .wn-np.playing .i-play { display: none; }
    #wcyt-nav .wn-np.playing .i-pause { display: block; }

    /* hamburger */
    #wcyt-nav .wn-burger { display: none; flex-direction: column; justify-content: center; gap: 5px; background: none; border: none; cursor: pointer; padding: 8px; }
    #wcyt-nav .wn-burger span { display: block; width: 22px; height: 2px; background: #ddd; border-radius: 2px; }

    /* mobile menu */
    #wcyt-mobile-menu {
      display: none; position: fixed; top: 64px; left: 0; right: 0; bottom: 0;
      background: #000; z-index: 9998; overflow-y: auto; padding: 16px 20px 40px; font-family: var(--nav-font);
    }
    #wcyt-mobile-menu.open { display: block; }
    #wcyt-mobile-menu a { display: block; font-size: 16px; font-weight: 500; color: var(--nav-muted); padding: 14px 4px; border-bottom: 1px solid var(--nav-border); text-decoration: none; }
    #wcyt-mobile-menu a:hover { color: #fff; }
    #wcyt-mobile-menu .wm-section { font-size: 10px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #777; padding: 20px 4px 6px; }
    #wcyt-mobile-menu .wm-sub a { font-size: 15px; padding: 12px 16px; border-bottom: 1px solid #181818; }

    /* responsive */
    @media (max-width: 1240px) { #wcyt-nav .wn-brand span { display: none; } #wcyt-nav .wn-brand b { font-size: 28px; } }
    @media (max-width: 1060px) {
      #wcyt-nav .wn-links { display: none; }
      #wcyt-nav .wn-burger { display: flex; }
      #wcyt-nav .wn-np { margin-left: auto; }
    }
    @media (max-width: 760px) {
      #wcyt-nav { padding: 0 14px; height: 64px; gap: 12px; }
      #wcyt-nav .wn-logo img { height: 46px; }
      #wcyt-nav .wn-brand { display: none; }
      #wcyt-nav .wn-np { padding: 0; gap: 10px; }
      #wcyt-nav .wn-np-art { display: none; }
      #wcyt-nav .wn-np-text { max-width: 150px; }
      #wcyt-nav .wn-np-btn { width: 40px; height: 40px; }
    }
  `;

  /* ── NAV STRUCTURE ──────────────────────────────────────────────────── */
  const NAV_LINKS = [
    { label: 'Home', href: '/' },
    {
      label: 'Listen', href: '/',
      children: [
        { label: 'Live Radio',     href: '/' },
        { label: 'Podcasts',       href: '/podcasts' },
        { label: 'Live Stream',    href: 'https://www.youtube.com/@HomesteadHighSchoolMedia', external: true },
        { label: 'Sports',         href: '/sports' },
      ]
    },
    { label: 'Contact', href: '/contact' },
    {
      label: 'About', href: '/about',
      children: [
        { label: 'About Us', href: '/about' },
        { label: 'Our Team', href: '/team' },
        { label: 'Awards',   href: '/awards' },
        { label: 'FCC Filing', href: 'https://publicfiles.fcc.gov/fm-profile/wcyt', external: true },
      ]
    },
  ];

  /* ── HELPERS ─────────────────────────────────────────────────────────── */
  function esc(s) {
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  const LOGO_SRC = '/images/squarespace/WCYT-removebg-preview.png';

  const chevronSvg = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6l4 4 4-4"/></svg>`;

  /* ── BUILD NAV ───────────────────────────────────────────────────────── */
  function buildNav() {
    const linksHtml = NAV_LINKS.map(item => {
      if (item.children) {
        const items = item.children.map(c =>
          `<a href="${esc(c.href)}"${c.external ? ' target="_blank" rel="noopener"' : ''}>${esc(c.label)}</a>`
        ).join('');
        return `
          <li class="wn-folder">
            <button class="wn-folder-btn">${esc(item.label)} ${chevronSvg}</button>
            <div class="wn-folder-menu">${items}</div>
          </li>`;
      }
      return `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>`;
    }).join('');

    const nav = document.createElement('nav');
    nav.id = 'wcyt-nav';
    nav.setAttribute('aria-label', 'Site navigation');
    nav.innerHTML = `
      <a class="wn-logo" href="/" aria-label="The Point 91 FM – Home">
        <img src="${esc(LOGO_SRC)}" alt="WCYT The Point 91 FM">
      </a>
      <a class="wn-brand" href="/"><b id="wn-name">THE POINT 91 FM</b><span id="wn-tag">Where Music is the Point</span></a>
      <ul class="wn-links">${linksHtml}</ul>
      <div class="wn-np" id="wn-np">
        <div class="wn-np-art" id="wn-np-art"></div>
        <div class="wn-np-text"><span class="wn-np-live"><i></i>LIVE · <span id="wn-np-st">THE POINT</span></span><span class="wn-np-song" id="wn-np-song">Loading…</span></div>
        <button class="wn-np-btn" id="wn-np-btn" aria-label="Play or pause live radio"><svg class="i-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><svg class="i-pause" viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg></button>
      </div>
      <button class="wn-burger" aria-label="Open menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>`;
    return nav;
  }

  /* ── BUILD MOBILE MENU ───────────────────────────────────────────────── */
  function buildMobile() {
    let html = '';
    for (const item of NAV_LINKS) {
      if (item.children) {
        html += `<div class="wm-section">${esc(item.label)}</div><div class="wm-sub">`;
        for (const c of item.children) {
          html += `<a href="${esc(c.href)}"${c.external ? ' target="_blank" rel="noopener"' : ''}>${esc(c.label)}</a>`;
        }
        html += `</div>`;
      } else {
        html += `<a href="${esc(item.href)}">${esc(item.label)}</a>`;
      }
    }
    const el = document.createElement('div');
    el.id = 'wcyt-mobile-menu';
    el.innerHTML = html;
    return el;
  }

  /* ── INJECT ──────────────────────────────────────────────────────────── */
  function inject() {
    // remember what belongs to the page (so a page swap can replace it)
    spaPageNodes = Array.from(document.body.children).filter(el => el.id !== 'wcyt-sticky');
    document.head.querySelectorAll('style:not([data-wn])').forEach(s => s.setAttribute('data-page', '1'));
    // CSS
    const style = document.createElement('style');
    style.setAttribute('data-wn', '1');
    style.textContent = css;
    document.head.appendChild(style);

    // Hide Squarespace header if present
    const sqHeader = document.querySelector('header#header');
    if (sqHeader) sqHeader.style.cssText = 'display:none!important';

    const nav = buildNav();
    const mobile = buildMobile();

    // Insert before first child of body
    document.body.insertBefore(mobile, document.body.firstChild);
    document.body.insertBefore(nav, document.body.firstChild);

    // Remove any existing simple .site-nav (custom pages)
    document.querySelectorAll('.site-nav').forEach(el => el.remove());

    /* ── INTERACTIONS ─────────────────────────────────────────────────── */
    // Desktop dropdowns
    nav.querySelectorAll('.wn-folder').forEach(folder => {
      const btn = folder.querySelector('.wn-folder-btn');
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const open = folder.classList.contains('open');
        // close all
        nav.querySelectorAll('.wn-folder.open').forEach(f => f.classList.remove('open'));
        if (!open) folder.classList.add('open');
      });
    });
    document.addEventListener('click', () => {
      nav.querySelectorAll('.wn-folder.open').forEach(f => f.classList.remove('open'));
    });

    initPlayer();
    initSpa();

    // Hamburger
    const burger = nav.querySelector('.wn-burger');
    burger.addEventListener('click', () => {
      const open = mobile.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    // Close mobile on link click
    mobile.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobile.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }


  /* ── LIVE PLAYER ─────────────────────────────────────────────────────── */
  const ST = [
    { name: 'THE POINT 91 FM', short: 'THE POINT', tag: 'Where Music is the Point',
      json: 'https://raw.githubusercontent.com/dunnand/WCYT-NowPlaying/main/point_recent.json',
      stream: 'https://securestreams2.autopo.st:1069/WCYT.mp3' },
    { name: 'WCYT 2.0', short: '2.0', tag: 'The Next Level of Radio',
      json: 'https://raw.githubusercontent.com/dunnand/WCYT-NowPlaying/main/wcyt2_recent.json',
      stream: 'https://securestreams2.autopo.st:1069/wcythd2.mp3' }
  ];
  let station = 0;
  try { station = localStorage.getItem('wcyt_station') === '1' ? 1 : 0; } catch (e) {}
  let audio = null, jn = 0;
  const $ = id => document.getElementById(id);

  function jsonp(url) {
    return new Promise(res => {
      const cb = '__wn' + (jn++), sc = document.createElement('script');
      const done = v => { res(v); delete window[cb]; sc.remove(); };
      window[cb] = done; sc.onerror = () => done(null);
      sc.src = url + '&callback=' + cb; document.head.appendChild(sc);
      setTimeout(() => done(null), 8000);
    });
  }
  var OV = null;
  async function artFor(n) {
    if (!OV) { try { OV = (await (await fetch('/images/art_overrides.json')).json()).overrides || {}; } catch (e) { OV = {}; } }
    var a = (n.artist || '').toLowerCase();
    var al = (n.album || '').split('•')[0].trim().toLowerCase();
    return OV[a + '|' + (n.title || '').toLowerCase()] || (n.album && OV[a + '|' + n.album.toLowerCase()]) || (al && OV[a + '|' + al]) || null;
  }
  async function liveNow(idx) {
    // live stream metadata is the freshest source ("Artist - Title")
    const j = await (await fetch('https://securestreams2.autopo.st:1069/status-json.xsl', { cache: 'no-store' })).json();
    let src = j.icestats.source; src = Array.isArray(src) ? src : [src];
    const want = ST[idx].stream.split('/').pop().toLowerCase();
    const m = src.find(x => (x.listenurl || '').toLowerCase().endsWith('/' + want));
    const t = m && m.title; if (!t) return null;
    const i = t.indexOf(' - ');
    return i > 0 ? { artist: t.slice(0, i), title: t.slice(i + 3) } : null;
  }
  async function refresh() {
    const idx = station;
    let n = null;
    const BAD = ['liner', 'legal id', 'btyb', 'sponsor'];
    const blk = r => !r || BAD.some(t => ((r.artist || '') + ' ' + (r.title || '')).toLowerCase().indexOf(t) > -1);
    try { n = await liveNow(idx); } catch (e) {}
    if (blk(n)) n = null;
    if (!n) { try { const j = await (await fetch(ST[idx].json, { cache: 'no-store' })).json(); n = blk(j.now) ? (j.recent || []).find(r => !blk(r)) : j.now; } catch (e) {} }
    if (idx !== station) return;
    if (!n) { $('wn-np-song').textContent = ST[idx].name; return; }
    $('wn-np-song').innerHTML = '<b>' + esc(n.artist) + '</b> — ' + esc(n.title);
    const u = await artFor(n);
    if (idx === station && u) $('wn-np-art').style.backgroundImage = "url('" + u + "')";
  }
  function setStation(i, noReload) {
    station = i;
    try { localStorage.setItem('wcyt_station', String(i)); } catch (e) {}
    $('wn-name').textContent = ST[i].name; $('wn-tag').textContent = ST[i].tag; $('wn-np-st').textContent = ST[i].short;
    $('wn-np-art').style.backgroundImage = '';
    if (audio && $('wn-np').classList.contains('playing')) { audio.src = ST[i].stream; audio.play().catch(() => {}); }
    if (!noReload) refresh();
  }
  function initPlayer() {
    $('wn-np-btn').addEventListener('click', () => {
      const box = $('wn-np');
      if (!audio) audio = new Audio();
      if (box.classList.contains('playing')) { audio.pause(); audio.src = ''; box.classList.remove('playing'); }
      else { audio.src = ST[station].stream; audio.play().catch(() => {}); box.classList.add('playing'); }
    });
    setStation(station);
    setInterval(refresh, 30000);
    // lets pages (homepage toggle / hero button) drive the same player
    window.WCYTNav = { setStation: setStation, toggle: () => $('wn-np-btn').click(), getStation: () => station,
      isPlaying: () => $('wn-np').classList.contains('playing') };
  }


  /* ── PAGE SWAPS (keeps the stream playing between pages) ─────────────── */
  let spaPageNodes = [], spaKey = '', spaBusy = false;
  const SPA_PATHS = ['/', '/about', '/awards', '/contact', '/team', '/sports', '/podcasts', '/playlist'];

  function spaNorm(u) {
    let p = u.pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
    if (p.length > 1) p = p.replace(/\/$/, '');
    return p || '/';
  }
  function spaEligible(a, e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
    if (!a || a.target && a.target !== '_self' || a.hasAttribute('download')) return null;
    let u; try { u = new URL(a.href, location.href); } catch (x) { return null; }
    if (u.origin !== location.origin || SPA_PATHS.indexOf(spaNorm(u)) < 0) return null;
    return u;
  }
  function spaLoadScript(src) {
    return new Promise(res => {
      const s = document.createElement('script');
      s.src = src; s.onload = s.onerror = () => { s.remove(); res(); };
      document.head.appendChild(s);
    });
  }
  async function spaRunScripts(scripts) {
    // run inline scripts in a private scope (no const/let clashes), page order preserved
    const dae = document.addEventListener, wae = window.addEventListener;
    document.addEventListener = function (t, f, o) { if (t === 'DOMContentLoaded') { setTimeout(f, 0); return; } return dae.call(this, t, f, o); };
    window.addEventListener = function (t, f, o) { if (t === 'load') { setTimeout(f, 0); return; } return wae.call(this, t, f, o); };
    let chunk = [];
    const flush = () => {
      if (!chunk.length) return;
      let code = chunk.join('\n;\n'); chunk = [];
      const names = []; code.replace(/^\s*(?:async\s+)?function\s+([A-Za-z_$][\w$]*)/gm, (m, nm) => { names.push(nm); });
      code += '\n;' + names.map(nm => 'try{if(typeof ' + nm + "!=='undefined')window." + nm + '=' + nm + ';}catch(e){}').join('');
      try { new Function(code)(); } catch (err) { console.error('[wcyt nav] page script failed', err); }
    };
    try {
      for (const s of scripts) {
        const src = s.getAttribute('src');
        if (!src) { chunk.push(s.textContent); continue; }
        flush();
        const p = new URL(src, location.href).pathname;
        if (p === '/nav.js') continue;
        if (p === '/playlist-widget.js' && window.WCYTPlaylist) continue;
        await spaLoadScript(src);
      }
      flush();
    } finally {
      setTimeout(() => { document.addEventListener = dae; window.addEventListener = wae; }, 50);
    }
  }
  async function spaGo(u, push) {
    if (spaBusy) { location.href = u.href; return; }
    spaBusy = true;
    try {
      const res = await fetch(u.pathname + u.search, { credentials: 'same-origin' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
      if (!doc.body) throw new Error('no body');

      // page-specific cleanup (intervals etc.)
      (window.__pageCleanup || []).forEach(f => { try { f(); } catch (x) {} });
      window.__pageCleanup = [];

      // head: swap page styles, title
      document.head.querySelectorAll('style[data-page]').forEach(s => s.remove());
      doc.head.querySelectorAll('style').forEach(s => {
        const c = document.importNode(s, true); c.setAttribute('data-page', '1'); document.head.appendChild(c);
      });
      doc.head.querySelectorAll('link[rel="stylesheet"]').forEach(l => {
        if (!document.head.querySelector('link[href="' + l.getAttribute('href') + '"]')) document.head.appendChild(document.importNode(l, true));
      });
      document.title = doc.title || document.title;
      document.body.className = doc.body.className;

      // body: replace page nodes, keep nav + player
      spaPageNodes.forEach(el => el.remove());
      const scripts = Array.from(doc.body.querySelectorAll('script'));
      scripts.forEach(s => s.remove());
      doc.body.querySelectorAll('#wcyt-nav, #wcyt-mobile-menu').forEach(el => el.remove());
      spaPageNodes = Array.from(doc.body.childNodes).map(nd => document.importNode(nd, true));
      spaPageNodes.forEach(nd => document.body.appendChild(nd));
      spaPageNodes = spaPageNodes.filter(nd => nd.nodeType === 1);

      if (push) history.pushState({ spa: 1 }, '', u.pathname + u.search + u.hash);
      spaKey = u.pathname + u.search;
      window.scrollTo(0, u.hash ? 0 : 0);
      document.querySelectorAll('.wn-folder.open').forEach(f => f.classList.remove('open'));
      const sq = document.querySelector('header#header'); if (sq) sq.style.cssText = 'display:none!important';

      await spaRunScripts(scripts);
      if (u.hash) { const t = document.getElementById(u.hash.slice(1)); if (t) t.scrollIntoView(); }
      refresh();
    } catch (err) {
      console.warn('[wcyt nav] falling back to full load', err);
      location.href = u.href;
    } finally { spaBusy = false; }
  }
  function initSpa() {
    spaKey = location.pathname + location.search;
    document.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href]');
      const u = a && spaEligible(a, e);
      if (!u) return;
      if (u.pathname + u.search === spaKey && u.hash) return;      // same-page anchor: browser handles it
      e.preventDefault();
      spaGo(u, true);
    });
    window.addEventListener('popstate', () => {
      if (location.pathname + location.search === spaKey) return;   // hash-only change
      const u = new URL(location.href);
      if (SPA_PATHS.indexOf(spaNorm(u)) < 0) { location.reload(); return; }
      spaGo(u, false);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();
