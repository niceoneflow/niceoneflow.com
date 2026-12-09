/* NiceOneFlow – kostra webu: načte návrh 4A (v/castice-tvary.js), CZ/EN, nakreslené obrazovky aplikací.
   Varianta = soubor v/<id>.js, který zavolá NOF.register({ id, theme, bg, fonts, mount(root, ctx) }).
   mount vrátí (nepovinně) funkci na úklid. Všechno, co jde přes ctx, se po přepnutí uklidí samo. */
(() => {
  // 2026-12-08: Luboš vybral jen 4A „Tvary z teček“; ostatní návrhy leží ve stare/
  const VARIANTS = [
    { id: 'castice-tvary', n: '4A', cs: 'Tvary z teček', en: 'Dot shapes' }
  ];
  const UI = {
    cs: { err: 'Stránku se nepodařilo spustit.', wip: 'Stránka se nenačetla. Zkuste ji obnovit.' },
    en: { err: 'The page failed to start.', wip: 'The page did not load. Please reload.' }
  };

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* bez úložiště to jde taky */ } }
  };

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = {
    out: t => 1 - Math.pow(1 - t, 3),
    inOut: t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    expo: t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))
  };
  // úsek a..b průběhu p přepočtený na 0..1
  const range = (p, a, b) => clamp((p - a) / (b - a));

  /* ---------- nakreslené obrazovky aplikací ---------- */
  const MOCK_CSS = `
.nm{--m-bg:#fff;--m-side:#f6f7f9;--m-ink:#15171c;--m-mute:#6b7079;--m-line:#e6e8ec;--m-acc:#0fb5a5;--m-acc-ink:#fff;--m-ok:#1f9d55;--m-warn:#c77c00;--m-bad:#d8452f;--m-r:14px;font:400 var(--m-fs,13px)/1.4 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--m-ink);text-align:left;letter-spacing:0;text-transform:none}
.nm *{box-sizing:border-box}
.nm-win{background:var(--m-bg);border-radius:var(--m-r);overflow:hidden;box-shadow:var(--m-shadow,0 30px 80px -30px rgba(0,0,0,.35),0 0 0 1px rgba(0,0,0,.06));width:100%}
.nm-top{display:flex;align-items:center;gap:.45em;padding:.7em .9em;border-bottom:1px solid var(--m-line);background:var(--m-side)}
.nm-top i{width:.75em;height:.75em;border-radius:50%;background:var(--m-line)}
.nm-url{margin:0 auto;font-size:.85em;color:var(--m-mute);background:var(--m-bg);padding:.2em 1.6em;border-radius:99px;border:1px solid var(--m-line)}
.nm-body{display:grid;grid-template-columns:11em minmax(0,1fr);min-height:22em}
.nm-side{background:var(--m-side);border-right:1px solid var(--m-line);padding:1em .8em;display:flex;flex-direction:column;gap:.25em}
.nm-side span{padding:.45em .7em;border-radius:.6em;color:var(--m-mute);font-weight:500}
.nm-side span.on{background:var(--m-bg);color:var(--m-ink);box-shadow:0 1px 0 var(--m-line)}
.nm-logo{display:flex;align-items:center;gap:.5em;font-weight:700;margin:0 0 .9em .3em}
.nm-mk{display:grid;place-items:center;width:1.7em;height:1.7em;border-radius:.5em;background:var(--m-acc);color:var(--m-acc-ink);font-size:.85em}
.nm-main{padding:1.2em 1.4em;display:flex;flex-direction:column;gap:.9em;min-width:0}
.nm-h{display:flex;align-items:center;gap:.8em}.nm-h b{font-size:1.35em;letter-spacing:-.01em}
.nm-pill{font-size:.85em;padding:.2em .7em;border-radius:99px;background:color-mix(in srgb,var(--m-warn) 15%,transparent);color:var(--m-warn);font-weight:600}
.nm-tabs{display:flex;gap:1.2em;border-bottom:1px solid var(--m-line)}
.nm-tabs span{padding:.4em 0;color:var(--m-mute);font-weight:500}.nm-tabs span.on{color:var(--m-ink);box-shadow:inset 0 -2px 0 var(--m-acc)}
.nm-tbl{display:flex;flex-direction:column}
.nm-tr{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) minmax(0,.9fr) minmax(0,1fr);gap:.8em;align-items:center;padding:.62em 0;border-bottom:1px solid var(--m-line);white-space:nowrap}
.nm-tr span{overflow:hidden;text-overflow:ellipsis}
.nm-tr3{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) minmax(0,.8fr)}
.nm-th{color:var(--m-mute);font-size:.85em;padding-top:0}
.nm .b{font-weight:600}.nm .r{text-align:right;font-variant-numeric:tabular-nums}
.nm-chip{display:inline-block;font-size:.82em;font-weight:600;padding:.18em .65em;border-radius:99px;background:color-mix(in srgb,currentColor 13%,transparent)}
.nm-toApprove,.nm-today{color:var(--m-warn)}.nm-approved,.nm-done{color:var(--m-ok)}.nm-inAbra{color:var(--m-acc)}.nm-overdue{color:var(--m-bad)}
.nm-reading{color:var(--m-acc);animation:nmPulse 1.6s ease-in-out infinite}
@keyframes nmPulse{50%{opacity:.45}}
.nm-detail{grid-template-columns:minmax(0,.9fr) minmax(0,1.2fr)}
.nm-paper{position:relative;margin:1.2em;background:#fff;color:#222;border-radius:.4em;box-shadow:0 .4em 1.6em -.6em rgba(0,0,0,.3),0 0 0 1px rgba(0,0,0,.05);padding:1.2em;overflow:hidden;align-self:start}
.nm-paper b{letter-spacing:.2em;font-size:.8em}
.nm-paper i{display:block;height:.45em;border-radius:.2em;background:#e9e9ee;margin:.7em 0;width:var(--w,80%)}
.nm-paper i.k{background:#cfd2d8;height:.6em}
.nm-scan{position:absolute;left:0;right:0;height:2.2em;top:0;background:linear-gradient(to bottom,transparent,color-mix(in srgb,var(--m-acc) 35%,transparent));border-bottom:2px solid var(--m-acc);animation:nmScan 2.8s ease-in-out infinite}
@keyframes nmScan{0%{top:-2.2em}100%{top:100%}}
.nm-fields{padding:1.2em 1.4em 1.2em 0;display:flex;flex-direction:column;gap:.6em;min-width:0}
.nm-fg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:.5em}
.nm-f{border:1px solid var(--m-line);border-radius:.6em;padding:.45em .7em;min-width:0}
.nm-f small{display:block;color:var(--m-mute);font-size:.78em}.nm-f b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nm-ai{align-self:flex-start;font-size:.8em;font-weight:600;color:var(--m-acc);background:color-mix(in srgb,var(--m-acc) 12%,transparent);padding:.2em .7em;border-radius:99px}
.nm-split>small{display:block;color:var(--m-mute);font-size:.8em;margin-bottom:.3em}
.nm-bar{display:grid;grid-template-columns:8.5em minmax(0,1fr) 4.4em;gap:.6em;align-items:center;padding:.25em 0;white-space:nowrap}
.nm-bar span{overflow:hidden;text-overflow:ellipsis}
.nm-bar i{height:.55em;border-radius:99px;background:var(--m-line);position:relative;overflow:hidden}
.nm-bar i::after{content:"";position:absolute;inset:0 auto 0 0;width:var(--w);background:var(--m-acc);border-radius:inherit}
.nm-bar b{text-align:right;font-variant-numeric:tabular-nums;font-weight:600}
.nm-btn{align-self:flex-start;margin-top:.2em;background:var(--m-acc);color:var(--m-acc-ink);font-weight:600;padding:.55em 1.3em;border-radius:.6em}
.nm-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.7em}
.nm-k{border:1px solid var(--m-line);border-radius:.7em;padding:.6em .8em}
.nm-k b{display:block;font-size:1.7em;line-height:1.1;letter-spacing:-.02em}
.nm-k small{color:var(--m-mute)}
.nm-k.nm-bad b{color:var(--m-bad)}.nm-k.nm-warn b{color:var(--m-warn)}.nm-k.nm-ok b{color:var(--m-ok)}
.nm-week{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.5em}
.nm-week span{border:1px solid var(--m-line);border-radius:.6em;padding:.4em .5em;display:flex;flex-direction:column;gap:.15em}
.nm-week span.on{border-color:var(--m-acc);box-shadow:0 0 0 1px var(--m-acc) inset}
.nm-week small{color:var(--m-mute);font-size:.75em}.nm-week b{font-size:1.05em}
.nm-week i{display:block;height:.35em;border-radius:99px;background:linear-gradient(90deg,var(--m-acc) calc(var(--n)*20%),var(--m-line) 0)}
.nm-phone{width:17em;background:var(--m-bg);border-radius:2.2em;padding:2.6em 1.1em 1.3em;box-shadow:var(--m-shadow,0 30px 80px -30px rgba(0,0,0,.4)),0 0 0 .55em var(--m-frame,#111),0 0 0 .62em #555;position:relative;display:flex;flex-direction:column;gap:.55em}
.nm-notch{position:absolute;top:.7em;left:50%;translate:-50% 0;width:5.5em;height:1.3em;border-radius:99px;background:var(--m-frame,#111)}
.nm-ph-top small{display:block;color:var(--m-mute);font-size:.78em}.nm-ph-top b{font-size:1.3em}
.nm-qr{display:flex;align-items:center;gap:.8em;border:1px dashed var(--m-line);border-radius:.8em;padding:.6em}
.nm-qr svg{width:3.6em;height:3.6em;flex:none}.nm-qr svg rect{fill:var(--m-ink)}
.nm-qr span{font-size:.85em;color:var(--m-mute)}
.nm-ph-item{background:var(--m-side);border-radius:.7em;padding:.55em .75em}.nm-ph-item b{display:block}.nm-ph-item small{color:var(--m-mute)}
.nm-check{display:flex;align-items:center;gap:.6em;padding:.35em .1em;border-bottom:1px solid var(--m-line)}
.nm-check i{width:1.15em;height:1.15em;border-radius:.35em;border:1.5px solid var(--m-line);flex:none;position:relative}
.nm-check.on i{background:var(--m-ok);border-color:var(--m-ok)}
.nm-check.on i::after{content:"";position:absolute;left:.34em;top:.1em;width:.3em;height:.6em;border:solid #fff;border-width:0 .14em .14em 0;rotate:45deg}
.nm-phone .nm-btn{align-self:stretch;text-align:center}
@media (prefers-reduced-motion:reduce){.nm-reading,.nm-scan{animation:none}}
`;

  function qrSvg() {
    let s = 7;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const n = 21;
    let r = '';
    const finder = (x, y) => (x >= 0 && x < 7 && y >= 0 && y < 7) && (x === 0 || x === 6 || y === 0 || y === 6 || (x > 1 && x < 5 && y > 1 && y < 5));
    const inFinderZone = (x, y) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        let on;
        if (inFinderZone(x, y)) {
          on = finder(x, y) || finder(x - (n - 7), y) || finder(x, y - (n - 7));
        } else on = rnd() > 0.52;
        if (on) r += `<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`;
      }
    }
    return `<svg viewBox="0 0 ${n} ${n}" aria-hidden="true">${r}</svg>`;
  }

  const pct = (lang, p) => (lang === 'cs' ? p.toFixed(2).replace('.', ',') + ' %' : p.toFixed(2) + '%');

  function makeMock(lang) {
    const L = window.NOF_CONTENT[lang];
    const m = L.mock;
    const chip = s => `<span class="nm-chip nm-${s}">${m[s]}</span>`;
    const top = url => `<div class="nm-top"><i></i><i></i><i></i><span class="nm-url">${url}</span></div>`;
    const montySide = `<div class="nm-side"><b class="nm-logo"><span class="nm-mk">M</span>Monty</b><span class="on">${m.invoices}</span><span>${m.buildings}</span><span>${m.tenants}</span><span>${m.budget}</span><span>${m.settings}</span></div>`;
    return {
      /* Monty: seznam faktur */
      monty() {
        return `<div class="nm nm-win nm-monty" role="img" aria-label="Monty: ${m.invoices}">${top('monty.app')}<div class="nm-body">${montySide}<div class="nm-main"><div class="nm-h"><b>${m.invoices}</b><span class="nm-pill">2 ${m.waiting}</span></div><div class="nm-tabs"><span class="on">${m.toApprove}</span><span>${m.approved}</span><span>${m.inAbra}</span></div><div class="nm-tbl"><div class="nm-tr nm-th"><span>${m.supplier}</span><span>${m.building}</span><span class="r">${m.amount}</span><span>${m.state}</span></div>${m.rows.map(r => `<div class="nm-tr"><span class="b">${r[0]}</span><span>${r[1]}</span><span class="r">${r[2]}</span><span>${chip(r[3])}</span></div>`).join('')}</div></div></div></div>`;
      },
      /* Monty: faktura, kterou čte AI, a rozúčtování na nájemce */
      montyDetail() {
        const r = m.rows[0];
        const due = lang === 'cs' ? '15. 12. 2026' : '15 Dec 2026';
        const lines = [['k', 46], ['', 82], ['', 64], ['', 74], ['k', 38], ['', 88], ['', 58], ['', 70], ['k', 52]];
        return `<div class="nm nm-win nm-monty" role="img" aria-label="Monty: ${m.split}">${top('monty.app')}<div class="nm-body nm-detail"><div class="nm-paper"><b>FAKTURA</b>${lines.map(([c, w]) => `<i class="${c}" style="--w:${w}%"></i>`).join('')}<div class="nm-scan"></div></div><div class="nm-fields"><span class="nm-ai">✦ ${m.aiRead}</span><div class="nm-fg"><div class="nm-f"><small>${m.supplier}</small><b>${r[0]}</b></div><div class="nm-f"><small>${m.building}</small><b>${r[1]}</b></div><div class="nm-f"><small>${m.amount}</small><b>${r[2]}</b></div><div class="nm-f"><small>${m.due}</small><b>${due}</b></div></div><div class="nm-split"><small>${m.split}</small>${m.tenantsSplit.map(([n, p]) => `<div class="nm-bar"><span>${n}</span><i style="--w:${p}%"></i><b>${pct(lang, p)}</b></div>`).join('')}</div><div class="nm-btn">${m.approve}</div></div></div></div>`;
      },
      /* FacilityFlow: přehled kontrol */
      ff() {
        return `<div class="nm nm-win nm-ff" role="img" aria-label="FacilityFlow: ${m.checks}">${top('facilityflow.app')}<div class="nm-body"><div class="nm-side"><b class="nm-logo"><span class="nm-mk">F</span>FacilityFlow</b><span class="on">${m.checks}</span><span>${m.faults}</span><span>${m.buildings}</span><span>${m.calendar}</span></div><div class="nm-main"><div class="nm-h"><b>${m.checks}</b></div><div class="nm-kpis"><div class="nm-k nm-bad"><b>3</b><small>${m.overdue}</small></div><div class="nm-k nm-warn"><b>5</b><small>${m.today}</small></div><div class="nm-k nm-ok"><b>12</b><small>${m.done}</small></div></div><div class="nm-week">${m.week.map((d, i) => `<span class="${i === 2 ? 'on' : ''}"><small>${d}</small><b>${14 + i}</b><i style="--n:${[2, 3, 5, 1, 2][i]}"></i></span>`).join('')}</div><div class="nm-tbl">${m.checkRows.map(r => `<div class="nm-tr nm-tr3"><span class="b">${r[0]}</span><span>${r[1]}</span><span>${chip(r[2])}</span></div>`).join('')}</div></div></div></div>`;
      },
      /* FacilityFlow: protokol v telefonu */
      ffPhone() {
        const c = m.checkRows[0];
        return `<div class="nm nm-phone nm-ff" role="img" aria-label="FacilityFlow: ${m.report}"><div class="nm-notch"></div><div class="nm-ph-top"><small>FacilityFlow</small><b>${m.report}</b></div><div class="nm-qr">${qrSvg()}<span>${m.scan}</span></div><div class="nm-ph-item"><b>${c[0]}</b><small>${c[1]}</small></div>${m.protocol.map((p, i) => `<div class="nm-check ${i < 3 ? 'on' : ''}"><i></i>${p}</div>`).join('')}<div class="nm-btn">${m.send}</div></div>`;
      }
    };
  }

  /* rozdělení textu na slova / písmena pro animace */
  const util = {
    words(str, cls = 'w') {
      return str.split(' ').map((w, i) => `<span class="${cls}" style="--i:${i}"><span>${w}</span></span>`).join(' ');
    },
    chars(str, cls = 'c') {
      let i = 0;
      return str.split(' ').map(w => `<span class="${cls}-w">${[...w].map(ch => `<span class="${cls}" style="--i:${i++}">${ch}</span>`).join('')}</span>`).join(' ');
    },
    seeded(seed = 1) {
      let s = seed % 2147483647 || 1;
      return () => (s = (s * 16807) % 2147483647) / 2147483647;
    }
  };

  /* ---------- registr a přepínání ---------- */
  const registry = {};
  const loading = {};
  let current = null;
  let token = 0;
  let lang = store.get('nof-lang') === 'en' ? 'en' : 'cs';
  // texty: content.js a přes ně content-novy.js (na ostrém webu vždy nová verze)
  const ver = 'novy';
  const merge = (a, b) => {
    if (!b || typeof b !== 'object' || Array.isArray(b)) return b === undefined ? a : b;
    const o = Object.assign({}, a);
    Object.keys(b).forEach(k => { o[k] = merge(a ? a[k] : undefined, b[k]); });
    return o;
  };
  const texts = () => (ver === 'novy' && window.NOF_CONTENT_NEW ? merge(window.NOF_CONTENT[lang], window.NOF_CONTENT_NEW[lang]) : window.NOF_CONTENT[lang]);
  const fontsLoaded = new Set();

  function loadFonts(q) {
    if (!q || fontsLoaded.has(q)) return;
    fontsLoaded.add(q);
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?' + q + '&display=swap';
    document.head.appendChild(l);
  }

  function ensure(id) {
    if (registry[id]) return Promise.resolve();
    if (loading[id]) return loading[id];
    loading[id] = new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = 'v/' + id + '.js';
      s.onload = () => (registry[id] ? res() : rej(new Error('Varianta ' + id + ' se nezaregistrovala.')));
      s.onerror = () => rej(new Error('Soubor v/' + id + '.js se nenačetl.'));
      document.body.appendChild(s);
    }).finally(() => { delete loading[id]; });
    return loading[id];
  }

  function makeCtx(root, def) {
    const bin = [];
    const rafs = new Set();
    let rafId = 0;
    let last = 0;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function loop(t) {
      const dt = Math.min(64, t - (last || t));
      last = t;
      rafs.forEach(f => {
        try { f(t, dt); } catch (e) { console.error(e); rafs.delete(f); }
      });
      rafId = rafs.size ? requestAnimationFrame(loop) : 0;
    }
    const pointer = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0, moved: false };
    const ctx = {
      id: def.id,
      root,
      lang,
      ver,
      t: texts(),
      reduced,
      pointer,
      clamp, lerp, ease, range,
      util,
      mock: makeMock(lang),
      css(text) {
        const s = document.createElement('style');
        s.textContent = text;
        root.prepend(s);
        return s;
      },
      $(sel) { return root.querySelector(sel); },
      $$(sel) { return [...root.querySelectorAll(sel)]; },
      on(target, type, fn, opts) {
        target.addEventListener(type, fn, opts);
        bin.push(() => target.removeEventListener(type, fn, opts));
      },
      raf(fn) {
        rafs.add(fn);
        if (!rafId) { last = 0; rafId = requestAnimationFrame(loop); }
        return () => rafs.delete(fn);
      },
      timeout(fn, ms) { const i = setTimeout(fn, ms); bin.push(() => clearTimeout(i)); return i; },
      interval(fn, ms) { const i = setInterval(fn, ms); bin.push(() => clearInterval(i)); return i; },
      observe(els, fn, opts) {
        const io = new IntersectionObserver(es => es.forEach(fn), opts || { threshold: 0.15 });
        [].concat(els).forEach(el => el && io.observe(el));
        bin.push(() => io.disconnect());
        return io;
      },
      /* přidá třídu, když prvek vjede do obrazovky (při „omezit pohyb“ hned) */
      reveal(sel, cls = 'in', opts) {
        const els = typeof sel === 'string' ? ctx.$$(sel) : [].concat(sel);
        if (reduced) { els.forEach(e => e.classList.add(cls)); return; }
        ctx.observe(els, e => { if (e.isIntersecting) e.target.classList.add(cls); }, opts || { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      },
      resize(el, fn) { const ro = new ResizeObserver(() => fn()); ro.observe(el); bin.push(() => ro.disconnect()); return ro; },
      /* průběh připnuté sekce: 0 když její vršek dojede nahoru, 1 když její spodek dojede dolů */
      progress(el) {
        const r = el.getBoundingClientRect();
        const span = r.height - innerHeight;
        if (span <= 0) return r.top <= 0 ? 1 : 0;
        return clamp(-r.top / span);
      },
      /* průchod obrazovkou: 0 když vršek vjíždí zespodu, 1 když spodek odjíždí nahoru */
      pass(el) {
        const r = el.getBoundingClientRect();
        return clamp((innerHeight - r.top) / (innerHeight + r.height));
      },
      cleanup(fn) { bin.push(fn); },
      navOffset: 0,
      go(sel) {
        const el = typeof sel === 'string' ? root.querySelector(sel) : sel;
        if (!el) return;
        const y = el.getBoundingClientRect().top + scrollY - (ctx.navOffset || 0);
        scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
      }
    };
    ctx.on(window, 'pointermove', e => {
      pointer.x = e.clientX; pointer.y = e.clientY;
      pointer.nx = (e.clientX / innerWidth) * 2 - 1;
      pointer.ny = (e.clientY / innerHeight) * 2 - 1;
      pointer.moved = true;
    }, { passive: true });
    // odkazy uvnitř stránky: <a data-go=".sekce"> (nikdy href="#…", to patří přepínači návrhů)
    ctx.on(root, 'click', e => {
      const a = e.target.closest('[data-go]');
      if (!a || !root.contains(a)) return;
      e.preventDefault();
      ctx.go(a.getAttribute('data-go'));
    });
    ctx._dispose = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafs.clear();
      bin.splice(0).reverse().forEach(f => { try { f(); } catch (e) { console.error(e); } });
    };
    return ctx;
  }

  const stage = document.getElementById('stage');
  const html = document.documentElement;

  function unmount() {
    if (!current) return;
    try { current.ctx._dispose(); } catch (e) { console.error(e); }
    stage.innerHTML = '';
    html.style.background = '';
    document.body.style.background = '';
    html.style.colorScheme = '';
    document.body.className = '';
    current = null;
  }

  async function show(id, keepScroll) {
    const my = ++token;
    const y = keepScroll ? scrollY : 0;
    if (!registry[id]) stage.setAttribute('aria-busy', 'true');
    try {
      await ensure(id);
    } catch (e) {
      if (my !== token) return;
      unmount();
      stage.innerHTML = `<div class="nof-err nof-wip"><b>${UI[lang].wip}</b></div>`;
      updateBar(id);
      return;
    }
    if (my !== token) return;
    stage.removeAttribute('aria-busy');
    unmount();
    stage.textContent = '';
    const def = registry[id];
    loadFonts(def.fonts);
    const root = document.createElement('div');
    root.className = 'nof-root v-' + id;
    stage.appendChild(root);
    const bg = def.bg || (def.theme === 'dark' ? '#000' : '#fff');
    html.style.background = bg;
    document.body.style.background = bg;
    html.style.colorScheme = def.theme === 'dark' ? 'dark' : 'light';
    const ctx = makeCtx(root, def);
    current = { id, ctx, root };
    try {
      const c = def.mount(root, ctx);
      if (typeof c === 'function') ctx.cleanup(c);
    } catch (e) {
      console.error(e);
      root.insertAdjacentHTML('beforeend', `<div class="nof-err"><b>${UI[lang].err}</b><span>${String(e && e.message)}</span></div>`);
    }
    updateBar(id);
    html.style.scrollBehavior = 'auto';
    scrollTo(0, y);
    requestAnimationFrame(() => { scrollTo(0, y); html.style.scrollBehavior = ''; });
  }

  /* ---------- lišta: jen přepínač CZ/EN ---------- */
  const bar = document.getElementById('nofBar');

  function updateBar() {
    bar.setAttribute('aria-label', lang === 'cs' ? 'Jazyk' : 'Language');
    bar.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  }

  function routeId() { return VARIANTS[0].id; }
  function route() {
    const id = routeId();
    if (!current || current.id !== id) show(id, false);
  }

  bar.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    store.set('nof-lang', lang);
    html.lang = lang;
    show(current ? current.id : routeId(), true);
  }));

  const st = document.createElement('style');
  st.textContent = MOCK_CSS;
  document.head.appendChild(st);

  window.NOF = {
    variants: VARIANTS,
    register(def) { registry[def.id] = def; },
    util, clamp, lerp, ease, range
  };

  html.lang = lang;
  route();
})();
