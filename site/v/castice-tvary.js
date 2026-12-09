/* Varianta 4A: Tvary z teček (další verze návrhu 4 „Částice“).
   Desítky tisíc svítících teček ve WebGL se skutečnou hloubkou: tečky mají vzdálenost (z),
   perspektivu a slábnou do dálky, tvary mají tloušťku a scéna se jemně naklání podle myši.
   Příběh je stejný jako u čtyřky: koule se nabije a vybuchne do slova niceoneflow (jako logo), pak
   budova → faktura → proud teček kolem ukázky Monty → telefon s QR → proud kolem ukázky
   FacilityFlow → cesta 01–04 → neuronová koule → obálka (napište nám). Mezi tvary tečky přeletí prostorem.
   Klik = rázová vlna, podržení = tečky se točí kolem kurzoru a při čtvrtině všech teček vybuchnou. Místo kurzoru je jen tečka.
   Bez WebGL kreslí stejné tvary plátno 2D s menším počtem teček. */
(() => {
  NOF.register({
    id: 'castice-tvary',
    theme: 'dark',
    bg: '#090e11',
    fonts: 'family=Sora:wght@300;400;600;700;800&family=Inter:wght@400;500;600&family=Montserrat:wght@800',
    mount(root, ctx) {
      const t = ctx.t;
      const cs = ctx.lang === 'cs';
      const RM = ctx.reduced;
      const MINT = '#49eaf2';
      // české jednopísmenné předložky a spojky nenechat na konci řádku
      const nb = s => {
        const keepMail = x => x.replace(/\be-mail/g, '<span style="white-space:nowrap">e-mail</span>');
        if (!cs) return keepMail(s);
        const r = x => x.replace(/(^|[\s(])([kKsSvVzZoOuUaAiI]) /g, '$1$2\u00a0');
        // „e-mail“ se nesmí rozdělit na konci řádku
        return keepMail(r(r(s)));
      };
      const fmt = n => n.toLocaleString(cs ? 'cs-CZ' : 'en-US');
      const nav = [['work', t.nav.work], ['monty', t.nav.apps], ['how', t.nav.how], ['about', t.nav.about], ['contact', t.nav.contact]];
      // pár vlastních slov (v textech webu nejsou): počítadlo, nápověda k myši, nadpis faktury
      const W8 = cs ? { dots: 'teček', hint: 'klikněte nebo podržte myš', inv: 'FAKTURA' } : { dots: 'dots', hint: 'click or hold the mouse', inv: 'INVOICE' };

      root.innerHTML = `
<canvas class="pc-cv" aria-hidden="true"></canvas>
<div class="pc-cur" aria-hidden="true"><i></i></div>
<header class="pc-nav">
  <button type="button" class="pc-brand" data-go=".pc-hero"><span class="pc-wm">niceone<span>flow</span></span><span class="pc-sr">NiceOneFlow</span></button>
  <nav>${nav.map(([k, l]) => `<button type="button" data-go=".pc-s-${k}">${l}</button>`).join('')}</nav>
  <button type="button" class="pc-cta" data-go=".pc-s-contact">${t.nav.cta}</button>
</header>
<main class="pc-page">
  <section class="pc-sec pc-hero">
    <div class="pc-slot pc-slot-word">
    </div>
    <div class="pc-hero-b">
      <div class="pc-hero-l">
        <h1>${nb(t.hero.title)}<span>${nb(t.hero.title2)}</span></h1>
      </div>
      <div class="pc-hero-r">
        <p class="pc-lead">${nb(t.hero.lead)}</p>
        <div class="pc-acts"><button type="button" class="pc-btn" data-go=".pc-s-contact">${t.hero.cta}</button><button type="button" class="pc-btn2" data-go=".pc-s-monty">${t.hero.cta2}</button></div>
      </div>
    </div>
  </section>

  <section class="pc-sec pc-s-work pc-two">
    <div class="pc-txt">
      <h2>${t.work.title}</h2>
      <p class="pc-lead">${nb(t.work.lead)}</p>
      <ul class="pc-list">${t.work.items.map(i => `<li><b>${i.t}</b><span>${nb(i.d)}</span></li>`).join('')}</ul>
    </div>
    <div class="pc-slot"></div>
  </section>

  <section class="pc-sec pc-s-monty pc-app-sec">
    <div class="pc-two pc-rev">
      <div class="pc-slot"></div>
      <div class="pc-txt">
        <p class="pc-eye">${t.apps.title}</p>
        <h2 class="pc-app"><span class="pc-lt pc-lt-monty" aria-hidden="true">monty<i></i></span><span class="pc-sr">Monty</span></h2>
        <p class="pc-tag">${t.apps.monty.tag}</p>
        <p class="pc-lead">${nb(t.apps.monty.desc)}</p>
        <ul class="pc-pts">${t.apps.monty.points.map(p => `<li>${nb(p)}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="pc-shot"><figure>
      <div class="pc-mw pc-real" data-app="monty"><img src="img/monty-prehled.webp" srcset="img/monty-prehled-800.webp 800w, img/monty-prehled-1200.webp 1200w, img/monty-prehled.webp 1920w" sizes="(min-width: 1180px) 1100px, calc(100vw - 40px)" loading="lazy" fetchpriority="low" width="1920" height="727" alt="${t.apps.monty.name}: ${t.apps.monty.shots[0]}" class="on" decoding="async"><img src="img/monty-faktury.webp" srcset="img/monty-faktury-800.webp 800w, img/monty-faktury-1200.webp 1200w, img/monty-faktury.webp 1920w" sizes="(min-width: 1180px) 1100px, calc(100vw - 40px)" loading="lazy" fetchpriority="low" width="1920" height="727" alt="${t.apps.monty.name}: ${t.apps.monty.shots[1]}" decoding="async"></div>
      <figcaption><span class="pc-tabs" role="group">${t.apps.monty.shots.map((s, i) => `<button type="button" data-i="${i}"${i ? '' : ' class="on"'}><span>${s}</span><span class="pc-tf" aria-hidden="true">${s}</span></button>`).join('')}</span><span class="pc-cap">${t.apps.real}</span></figcaption>
    </figure></div>
  </section>

  <section class="pc-sec pc-s-ff pc-app-sec">
    <div class="pc-two">
      <div class="pc-txt">
        ${(t.apps.title2 ?? t.apps.title) ? `<p class="pc-eye">${t.apps.title2 ?? t.apps.title}</p>` : ''}
        <h2 class="pc-app"><span class="pc-lt pc-lt-ff" aria-hidden="true">flow<i></i></span><span class="pc-sr">FacilityFlow</span></h2>
        <p class="pc-tag">${t.apps.ff.tag}</p>
        <p class="pc-lead">${nb(t.apps.ff.desc)}</p>
        <ul class="pc-pts">${t.apps.ff.points.map(p => `<li>${nb(p)}</li>`).join('')}</ul>
      </div>
      <div class="pc-slot"></div>
    </div>
    <div class="pc-shot"><figure>
      <div class="pc-mw pc-real" data-app="ff"><img src="img/ff-prehled.webp" srcset="img/ff-prehled-800.webp 800w, img/ff-prehled-1200.webp 1200w, img/ff-prehled.webp 1920w" sizes="(min-width: 1180px) 1100px, calc(100vw - 40px)" loading="lazy" fetchpriority="low" width="1920" height="798" alt="${t.apps.ff.name}: ${t.apps.ff.shots[0]}" class="on" decoding="async"><img src="img/ff-denik.webp" srcset="img/ff-denik-800.webp 800w, img/ff-denik-1200.webp 1200w, img/ff-denik.webp 1920w" sizes="(min-width: 1180px) 1100px, calc(100vw - 40px)" loading="lazy" fetchpriority="low" width="1920" height="798" alt="${t.apps.ff.name}: ${t.apps.ff.shots[1]}" decoding="async"></div>
      <figcaption><span class="pc-tabs" role="group">${t.apps.ff.shots.map((s, i) => `<button type="button" data-i="${i}"${i ? '' : ' class="on"'}><span>${s}</span><span class="pc-tf" aria-hidden="true">${s}</span></button>`).join('')}</span><span class="pc-cap">${t.apps.real}</span></figcaption>
    </figure></div>
  </section>

  <section class="pc-sec pc-s-how">
    <div class="pc-head"><h2>${t.how.title}</h2></div>
    <div class="pc-slot pc-slot-flow"></div>
    <div class="pc-steps">${t.how.steps.map(s => `<article><h3>${s.t}</h3><p>${nb(s.d)}</p></article>`).join('')}</div>
  </section>

  <section class="pc-sec pc-s-about pc-two">
    <div class="pc-txt">
      <h2>${t.about.title}</h2>
      <p class="pc-big">${nb(t.about.text)}</p>
      <ul class="pc-vals">${t.about.values.map(v => `<li><h3>${v.t}</h3><p>${nb(v.d)}</p></li>`).join('')}</ul>
    </div>
    <div class="pc-slot"></div>
  </section>

  <section class="pc-sec pc-s-contact pc-two">
    <div class="pc-txt">
      <h2>${nb(t.contact.title).replace('? ', '?<br>')}</h2>
      <p class="pc-lead">${nb(t.contact.text)}</p>
      <a class="pc-mail" href="mailto:${t.contact.email}">${t.contact.email}</a>
    </div>
    <div class="pc-slot"></div>
  </section>

  <footer class="pc-foot">
    <b class="pc-fbrand"><span class="pc-wm" aria-hidden="true">niceone<span>flow</span></span><span class="pc-sr">NiceOneFlow</span></b><span>${t.contact.email}</span><span>${t.footer.copy}</span>${t.footer.legal ? `<span class="pc-legal">${t.footer.legal}</span>` : ''}
  </footer>
</main>`;
      // skutečné snímky aplikací: dva na aplikaci, střídají se samy, záložky přepnou ručně
      ctx.$$('.pc-real').forEach(mw => {
        const fig = mw.closest('figure'), imgs = [...mw.querySelectorAll('img')], tabs = [...fig.querySelectorAll('.pc-tabs button')];
        // karusel: aktivní záložka se plní mátovou (CSS animace pcShotFill), po jejím konci přijede další snímek;
        // pod myší nebo mimo obrazovku se plnění zastaví, prstem jde snímek přetáhnout
        let cur = -1, seen = false, hover = false, sx = null;
        const hold = () => fig.classList.toggle('pc-hold', !seen || hover);
        const go = (i, dir) => {
          if (i === cur) return;
          mw.style.setProperty('--dir', dir || (cur < 0 || i > cur ? 1 : -1));
          const n = imgs[i];
          // přijíždějící snímek postavit bez animace na správnou stranu
          n.style.transition = 'none'; n.classList.remove('out'); void n.offsetWidth; n.style.transition = '';
          imgs.forEach((m, j) => { m.classList.toggle('on', j === i); m.classList.toggle('out', j === cur); });
          tabs.forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-pressed', j === i); });
          cur = i;
        };
        const step = d => go((cur + d + imgs.length) % imgs.length, d);
        tabs.forEach((b, i) => {
          ctx.on(b, 'click', () => go(i));
          const f = b.querySelector('.pc-tf');
          if (f) ctx.on(f, 'animationend', () => { if (cur === i) step(1); });
        });
        ctx.on(fig, 'pointerenter', e => { if (e.pointerType === 'mouse') { hover = true; hold(); } });
        ctx.on(fig, 'pointerleave', e => { if (e.pointerType === 'mouse') { hover = false; hold(); } });
        ctx.on(mw, 'pointerdown', e => { sx = e.pointerType === 'mouse' ? null : e.clientX; });
        ctx.on(mw, 'pointercancel', () => { sx = null; });
        ctx.on(mw, 'pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); });
        ctx.observe(mw, e => { seen = e.isIntersecting; hold(); }, { threshold: 0.3 });
        if (RM) fig.classList.add('pc-still');
        hold();
        go(0);
      });

      const V = '.v-castice-tvary';
      ctx.css(`
${V}{--mint:${MINT};--ink:#f2f6f8;--mute:#8d95a1;--soft:#b9c0ca;--line:#1f242c;background:#090e11;color:var(--ink);font:400 17px/1.6 Inter,system-ui,sans-serif}
${V},${V} *{cursor:none!important}
${V} a{color:inherit;text-decoration:none}
${V} button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;text-align:inherit}
${V} :is(a,button):focus-visible{outline:2px solid var(--mint);outline-offset:4px;border-radius:6px}
${V} :is(.pc-cta,.pc-btn,.pc-btn2):focus-visible{border-radius:99px}
${V} ::selection{background:rgba(73,234,242,.32);color:#fff}
${V}.pc-grab{-webkit-user-select:none;user-select:none}
${V} .pc-cv{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;display:block}
${V} .pc-cur{position:fixed;left:0;top:0;width:0;height:0;z-index:2147482000;pointer-events:none;opacity:0;transition:opacity .15s}
${V} .pc-cur.on{opacity:1}
${V} .pc-cur i{position:absolute;left:-5px;top:-5px;width:10px;height:10px;border-radius:50%;background:var(--mint);box-shadow:0 0 10px 1px rgba(73,234,242,.55);transition:transform .16s cubic-bezier(.3,.7,.3,1.35),background-color .16s,box-shadow .16s}
${V} .pc-cur.hov i{transform:scale(1.8);background:rgba(73,234,242,.3);box-shadow:0 0 0 1px rgba(73,234,242,.95),0 0 0 2px rgba(9,14,17,.6),0 0 16px rgba(73,234,242,.5)}
${V} .pc-cur.down i{transform:scale(.7)}
${V} .pc-cur.hov.down i{transform:scale(1.45)}
${V} .pc-page{position:relative;z-index:1}
${V} .pc-nav{position:fixed;top:0;left:0;right:0;z-index:20;display:flex;align-items:center;gap:30px;padding:20px max(4vw,16px);background:linear-gradient(#090e11 0,#090e11 72%,#090e1100)}
${V} .pc-brand{display:flex;align-items:center;gap:12px;font:700 19px/1 Sora,sans-serif;letter-spacing:-.02em}
${V} .pc-wm{font:700 21px/1 Sora,sans-serif;letter-spacing:-.03em;color:var(--ink)}
${V} .pc-wm span{color:var(--mint)}
${V} .pc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
${V} .pc-fbrand{display:flex;align-items:center;gap:10px}
${V} .pc-fbrand .pc-wm{font-size:19px}
${V} .pc-nav nav{display:flex;gap:26px;margin-left:auto;font-size:15px;color:#c3c9d2}
${V} .pc-nav nav button{transition:color .2s}
${V} .pc-nav nav button:hover{color:var(--mint)}
${V} .pc-cta{font-weight:600;font-size:15px;line-height:1.6;padding:10px 18px;border-radius:99px;box-shadow:inset 0 0 0 1.5px var(--mint);color:var(--mint);transition:background .2s,color .2s}
${V} .pc-cta:hover{background:var(--mint);color:#090e11}
${V} .pc-sec{position:relative;padding:clamp(88px,11vh,120px) max(5vw,16px) clamp(56px,7vh,80px);max-width:1440px;margin:0 auto}
${V} .pc-slot{position:relative;min-height:min(64vh,640px)}
${V} .pc-hero{display:flex;flex-direction:column;justify-content:center;min-height:100vh;max-width:none;padding:92px 2vw clamp(56px,9vh,100px)}
${V} .pc-slot-word{flex:0 0 auto;min-height:0;height:30vh;margin-bottom:36px;transition:opacity .35s}
${V} .pc-count{position:absolute;right:1.5%;bottom:0;margin:0;font:500 11px/1.3 ui-monospace,"SF Mono",Menlo,Consolas,monospace;letter-spacing:.2em;text-transform:uppercase;color:var(--mute);white-space:nowrap}
${V} .pc-count b{color:var(--ink);font-weight:600;font-variant-numeric:tabular-nums}
${V} .pc-count span{color:#5f6874}
${V} .pc-hero-b{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:48px;align-items:end;width:min(100% - 2*(max(5vw,16px) - 2vw),1440px - 2*max(5vw,16px));margin-inline:auto}
${V} .pc-eye{margin:0 0 14px;color:var(--mint);font-weight:600;font-size:15px}
${V} h1{margin:0;font:600 clamp(40px,4.6vw,68px)/1.02 Sora,sans-serif;letter-spacing:-.035em;text-wrap:balance}
${V} h1 span{display:block;color:var(--mute)}
${V} .pc-lead{margin:0;color:var(--soft);font-size:18px;max-width:46ch}
${V} .pc-acts{display:flex;gap:14px;margin-top:26px;flex-wrap:wrap}
${V} .pc-btn{background:var(--mint);color:#090e11;font-weight:600;padding:14px 22px;border-radius:99px;transition:transform .2s,box-shadow .2s}
${V} .pc-btn:hover{transform:translateY(-2px);box-shadow:0 10px 30px -8px ${MINT}88}
${V} .pc-btn2{font-weight:600;padding:14px 22px;border-radius:99px;box-shadow:inset 0 0 0 1px #3a414c;transition:box-shadow .2s}
${V} .pc-btn2:hover{box-shadow:inset 0 0 0 1px #fff}
${V} .pc-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:56px;align-items:center}
${V} .pc-rev{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr)}
${V} h2{margin:0 0 20px;font:600 clamp(40px,4.4vw,64px)/1.02 Sora,sans-serif;letter-spacing:-.035em;text-wrap:balance}
${V} h2.pc-app{font-size:clamp(56px,6.4vw,96px);margin-bottom:6px}
${V} .pc-tag{margin:0 0 18px;color:var(--mint);font-weight:600}
${V} .pc-list{list-style:none;margin:34px 0 0;padding:0;display:grid}
${V} .pc-list li{display:grid;grid-template-columns:150px minmax(0,1fr);gap:20px;padding:16px 0;border-top:1px solid var(--line)}
${V} .pc-list b{font:600 19px/1.3 Sora,sans-serif}
${V} .pc-list span{color:var(--soft);font-size:16px}
${V} .pc-pts{list-style:none;margin:26px 0 0;padding:0;display:grid;gap:10px}
${V} .pc-pts li{display:flex;gap:12px;align-items:center}
${V} .pc-pts li::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--mint);box-shadow:0 0 12px var(--mint);flex:none}
${V} .pc-app-sec{padding-bottom:64px}
${V} .pc-shot{position:relative;z-index:1;max-width:1100px;margin:36px auto 0}
${V} .pc-shot figure{margin:0;--m-fs:14px}
${V} .pc-shot .nm{--m-bg:#14171c;--m-side:#101317;--m-ink:#e9edf2;--m-mute:#8a93a0;--m-line:#252a33;--m-acc:${MINT};--m-acc-ink:#090e11;--m-ok:${MINT};--m-warn:#f5c451;--m-bad:#ff6b5e;--m-shadow:0 50px 120px -40px #000,0 0 0 1px rgba(255,255,255,.07)}
${V} .pc-mw{position:relative;border-radius:14px}
${V} .pc-mw::after{content:"";position:absolute;inset:0;border-radius:14px;pointer-events:none;opacity:0;transition:opacity .4s;background:radial-gradient(380px circle at var(--mx,50%) var(--my,50%),rgba(73,234,242,.13),transparent 68%)}
${V} .pc-mw::before{content:"";position:absolute;inset:-1px;z-index:2;border-radius:15px;padding:1.5px;pointer-events:none;opacity:0;transition:opacity .4s;background:radial-gradient(320px circle at var(--mx,50%) var(--my,50%),${MINT},rgba(73,234,242,0) 72%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
${V} .pc-mw.on::before,${V} .pc-mw.on::after{opacity:1}
${V} .pc-shot figcaption{display:flex;align-items:center;flex-wrap:wrap;gap:8px 18px;width:fit-content;margin-top:14px;padding:5px 18px 5px 5px;border-radius:999px;background:#090e11;box-shadow:0 0 24px 10px #090e11;font-size:13px;color:var(--mute)}
${V} .pc-real{display:grid;overflow:hidden;touch-action:pan-y;background:#f2f4f7;box-shadow:0 50px 120px -40px #000,0 0 0 1px rgba(255,255,255,.09)}
${V} .pc-real img{grid-area:1/1;display:block;width:100%;height:auto;opacity:0;transform:translateX(calc(var(--dir,1) * 6%)) scale(.97);filter:blur(5px);transition:opacity .8s ease,transform 1.1s cubic-bezier(.22,1,.36,1),filter .8s ease}
${V} .pc-real img.out{transform:translateX(calc(var(--dir,1) * -6%)) scale(.97)}
${V} .pc-real img.on{opacity:1;transform:none;filter:none}
${V} .pc-still .pc-real img{transform:none;filter:none;transition:opacity .4s ease}
${V} .pc-real::after{z-index:1}
${V} .pc-tabs{display:inline-flex;gap:4px;padding:3px;border:1px solid var(--line);border-radius:999px}
${V} .pc-tabs button{position:relative;overflow:hidden;padding:6px 14px;border:0;border-radius:999px;background:none;color:var(--soft);font:500 13px/1 Inter,sans-serif;cursor:pointer;transition:background .3s,color .3s}
${V} .pc-tabs button:hover{color:var(--ink)}
${V} .pc-tabs button.on{background:rgba(73,234,242,.16);color:var(--ink)}
${V} .pc-tf{position:absolute;inset:0;display:grid;place-items:center;border-radius:inherit;background:var(--mint);color:#090e11;clip-path:inset(0 100% 0 0);pointer-events:none}
${V} .pc-tabs .on .pc-tf{animation:pcShotFill 3.5s linear forwards}
${V} .pc-hold .pc-tabs .on .pc-tf{animation-play-state:paused}
${V} .pc-still .pc-tabs .on .pc-tf{animation:none;clip-path:none}
@keyframes pcShotFill{to{clip-path:inset(0 0 0 0)}}
${V} .pc-lt{display:inline-flex;align-items:baseline;padding:.2em .42em .26em;border-radius:.26em;font-size:clamp(44px,4.6vw,66px);line-height:1;white-space:nowrap}
${V} .pc-lt i{display:inline-block;width:.25em;height:.25em;margin-left:.07em}
${V} .pc-lt-monty{background:#fff;color:#012d55;font-family:Montserrat,sans-serif;font-weight:800;letter-spacing:-.03em}
${V} .pc-lt-monty i{background:#5a4069}
${V} .pc-lt-ff{background:#012d55;color:#fff;font-family:Sora,sans-serif;font-weight:700;letter-spacing:-.04em;box-shadow:0 0 0 1px rgba(255,255,255,.1)}
${V} .pc-lt-ff i{background:#49eaf2}
${V} .pc-head{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:end}
${V} .pc-head h2{margin:0}
${V} .pc-slot-flow{min-height:clamp(230px,33vh,330px);margin:20px 0 6px}
${V} .pc-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px;text-align:center}
${V} .pc-steps h3{margin:0 0 10px;font:600 22px/1.2 Sora,sans-serif}
${V} .pc-steps p{margin:0;color:var(--soft);font-size:16px}
${V} .pc-big{margin:0;font:300 clamp(24px,2.4vw,34px)/1.3 Sora,sans-serif;letter-spacing:-.01em}
${V} .pc-vals{list-style:none;margin:32px 0 0;padding:0;display:grid}
${V} .pc-vals li{display:grid;grid-template-columns:150px minmax(0,1fr);gap:20px;align-items:baseline;padding:13px 0;border-top:1px solid var(--line)}
${V} .pc-vals h3{margin:0;font:600 18px/1.3 Sora,sans-serif;color:var(--mint)}
${V} .pc-vals p{margin:0;color:var(--soft);font-size:16px}
${V} .pc-mail{display:inline-block;margin-top:30px;font:600 clamp(28px,3.4vw,48px)/1.1 Sora,sans-serif;letter-spacing:-.03em;color:var(--mint);border-bottom:2px solid var(--mint);padding-bottom:4px;word-break:break-all;transition:text-shadow .25s}
${V} .pc-mail:hover{text-shadow:0 0 24px ${MINT}99}
${V} .pc-city{color:var(--mute);margin:18px 0 0}
${V} .pc-foot{position:relative;display:flex;flex-wrap:wrap;gap:12px 32px;align-items:center;padding:40px max(5vw,16px) 120px;border-top:1px solid var(--line);color:var(--mute);font-size:15px;max-width:1440px;margin:0 auto}
${V} .pc-foot b{color:var(--ink);font:700 18px Sora,sans-serif;margin-right:auto}
${V} .pc-foot b .pc-wm span{color:var(--mint)}
${V} .pc-legal{flex-basis:100%;text-align:right;font-size:13px}
@media (max-width:700px){${V} .pc-legal{text-align:left}}
${RM ? '' : `@keyframes pctUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
${V} .pc-hero-b>*{animation:pctUp 1.1s cubic-bezier(.2,.7,.2,1) .25s both}
${V} .pc-hero-b>:nth-child(2){animation-delay:.4s}
${V} .pc-count{animation:pctUp .8s ease .2s both}`}
@media (max-width:900px){
${V} .pc-nav nav{display:none}
${V} .pc-two,${V} .pc-rev,${V} .pc-hero-b,${V} .pc-head{grid-template-columns:minmax(0,1fr)}
${V} .pc-rev .pc-slot{order:2}
${V} .pc-slot:not(.pc-slot-word){min-height:46vh}
${V} .pc-hero{padding-top:84px}
${V} .pc-slot-word{margin-bottom:20px}
${V} .pc-hero-b{gap:24px}
${V} .pc-steps{grid-template-columns:repeat(2,minmax(0,1fr))}
${V} .pc-list li,${V} .pc-vals li{grid-template-columns:minmax(0,1fr);gap:4px}
}
@media (max-width:560px){
${V} .pc-steps{grid-template-columns:minmax(0,1fr)}
${V} .pc-count span{display:none}
}
`);

      /* ================= kurzor: jen tečka ================= */
      const curEl = ctx.$('.pc-cur');
      let curOn = false;
      const curShow = v => { if (v !== curOn) { curOn = v; curEl.classList.toggle('on', v); } };
      ctx.on(window, 'pointermove', e => {
        if (e.pointerType === 'touch') { curShow(false); return; }
        const el = e.target;
        const bar = !!(el && el.closest && el.closest('.nof-bar,.nof-show'));
        curEl.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
        curShow(!bar);
        const hv = !bar && !!(el && el.closest && el.closest('a,button,[data-go],[role=button],label'));
        if (hv !== curEl.classList.contains('hov')) curEl.classList.toggle('hov', hv);
      }, { passive: true });
      ctx.on(document.documentElement, 'mouseleave', () => curShow(false));
      ctx.on(window, 'blur', () => { curShow(false); curEl.classList.remove('down'); });

      /* ================= plátno: WebGL, jinak 2D ================= */
      let cv = ctx.$('.pc-cv');
      let gl = null, g2 = null, MODE = 'gl';
      let PP = null, PL = null, UP = {}, UL = {}, BD = null, BS = null, BX = null, BL = null, SH = [];
      let dead = false;
      let glWait = null, started = false, soft2D = false, lastFT = 0;   // soft2D: bez grafické karty, 30 snímků/s v rozlišení 1×   // KHR_parallel_shader_compile: shadery se kompilují na pozadí, kreslí se až po dokončení
      const D = 1100;   // vzdálenost kamery v pixelech (perspektiva)
      const VS_COMMON = `
attribute vec4 a_p;
uniform vec2 u_res; uniform vec3 u_piv; uniform mat3 u_rot; uniform float u_D;
vec4 proj(vec3 q, out float s){
  vec3 p = u_rot * (q - u_piv);
  s = u_D / max(u_D * 0.3, u_D - p.z);
  vec2 sc = u_piv.xy + p.xy * s;
  return vec4(sc.x / u_res.x * 2.0 - 1.0, 1.0 - sc.y / u_res.y * 2.0, 0.0, 1.0);
}`;
      const VS_PT = VS_COMMON + `
attribute float a_s;
uniform float u_px, u_gs, u_ga;
varying vec4 v_c;
void main(){
  float s; gl_Position = proj(a_p.xyz, s);
  float m = step(5.0, a_p.w);
  float a = a_p.w - m * 10.0;
  float sz = a_s * s * u_px * u_gs;
  gl_PointSize = clamp(sz, 1.0, 72.0);
  float k = min(1.0, sz);
  vec3 col = mix(vec3(0.93, 0.95, 0.98), vec3(0.286, 0.918, 0.949), m);
  v_c = vec4(col, a * clamp(s * s, 0.15, 1.9) * u_ga * k);
}`;
      const FS_PT = `precision mediump float;
varying vec4 v_c;
void main(){
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float d = dot(q, q);
  if (d > 1.0) discard;
  gl_FragColor = vec4(v_c.rgb, v_c.a * exp(-d * 3.2) * (1.0 - d));
}`;
      const VS_LN = VS_COMMON + `
varying float v_a;
void main(){ float s; gl_Position = proj(a_p.xyz, s); v_a = a_p.w * clamp(s, 0.35, 1.4); }`;
      const FS_LN = `precision mediump float;
varying float v_a;
uniform vec3 u_col;
void main(){ gl_FragColor = vec4(u_col, v_a); }`;

      function initGL() {
        let c = null;
        // failIfMajorPerformanceCaveat: bez grafické karty (WebGL kreslené procesorem) raději lehčí plátno 2D
        try { c = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true }); } catch (e) { c = null; }
        if (!c) return false;
        try {
          // jen zadat kompilaci a linkování; na stav se ptáme až v glReady (dotaz na stav jinak blokuje stránku)
          const ext = c.getExtension('KHR_parallel_shader_compile');
          const sh = (type, src) => {
            const s = c.createShader(type); SH.push(s);
            c.shaderSource(s, src); c.compileShader(s);
            return s;
          };
          const prog = (vs, fs) => {
            const p = c.createProgram();
            c.attachShader(p, sh(c.VERTEX_SHADER, vs)); c.attachShader(p, sh(c.FRAGMENT_SHADER, fs));
            c.bindAttribLocation(p, 0, 'a_p');
            if (vs === VS_PT) c.bindAttribLocation(p, 1, 'a_s');
            c.linkProgram(p);
            return p;
          };
          PP = prog(VS_PT, FS_PT);
          PL = prog(VS_LN, FS_LN);
          BD = c.createBuffer(); BS = c.createBuffer(); BX = c.createBuffer(); BL = c.createBuffer();
          c.clearColor(13 / 255, 15 / 255, 18 / 255, 1);
          c.disable(c.DEPTH_TEST);
          c.enable(c.BLEND);
          c.blendFunc(c.SRC_ALPHA, c.ONE);
          gl = c;
          glWait = ext || null;
          if (!ext && !finishGL()) { freeGL(); return false; }
          return true;
        } catch (e) {
          console.warn('WebGL se nespustilo, kreslí plátno 2D.', e);
          return false;
        }
      }
      // shadery hotové? 'wait' = ještě se kompilují, 'ok' = kreslit, 'fail' = přejít na 2D
      function glReady() {
        if (!glWait) return 'ok';
        const k = glWait.COMPLETION_STATUS_KHR;
        if (!gl.getProgramParameter(PP, k) || !gl.getProgramParameter(PL, k)) return 'wait';
        glWait = null;
        return finishGL() ? 'ok' : 'fail';
      }
      function finishGL() {
        const c = gl;
        try {
          [PP, PL].forEach(p => {
            if (c.getProgramParameter(p, c.LINK_STATUS)) return;
            const bad = SH.find(s => !c.getShaderParameter(s, c.COMPILE_STATUS));
            throw new Error((bad && c.getShaderInfoLog(bad)) || c.getProgramInfoLog(p) || 'link');
          });
          const U = (p, names) => { const o = {}; names.forEach(k => { o[k] = c.getUniformLocation(p, k); }); return o; };
          const base = ['u_res', 'u_piv', 'u_rot', 'u_D'];
          UP = U(PP, base.concat(['u_px', 'u_gs', 'u_ga']));
          UL = U(PL, base.concat(['u_col']));
          return true;
        } catch (e) {
          console.warn('WebGL se nespustilo, kreslí plátno 2D.', e);
          return false;
        }
      }
      function freeGL() {
        if (!gl) return;
        const c = gl;
        try {
          [BD, BS, BX, BL].forEach(b => b && c.deleteBuffer(b));
          [PP, PL].forEach(p => p && c.deleteProgram(p));
          SH.forEach(s => c.deleteShader(s));
          const lose = c.getExtension('WEBGL_lose_context');
          if (lose) lose.loseContext();
        } catch (e) { /* kontext už je pryč */ }
        SH = []; gl = null; glWait = null; PP = PL = BD = BS = BX = BL = null;
      }
      // náhradní plátno 2D (nové plátno, staré mohlo mít kontext WebGL)
      function to2D() {
        freeGL();
        const c = document.createElement('canvas');
        c.className = 'pc-cv'; c.setAttribute('aria-hidden', 'true');
        cv.replaceWith(c);
        cv = c; MODE = '2d';
        g2 = cv.getContext('2d', { willReadFrequently: true });   // bez grafické karty: plátno počítané procesorem je rychlejší
      }
      // kreslení se spustí až podle probeGPU: s grafickou kartou WebGL, bez ní (WebGL kreslené procesorem) plátno 2D
      function startCanvas(soft) {
        soft2D = !!soft;
        if (soft || !initGL()) to2D();
        if (MODE === 'gl') ctx.on(cv, 'webglcontextlost', onLost);
      }
      // na vedlejším vlákně zjistit, jestli WebGL kreslí grafická karta: bez ní trvá už samotné vytvoření kontextu
      // i přes sekundu a zablokovalo by stránku; výsledek: soft = true → plátno 2D
      function probeGPU(done) {
        let fin = false, w = null, url = '';
        const end = soft => { if (fin) return; fin = true; if (w) { try { w.terminate(); } catch (e) { /* už skončil */ } } if (url) URL.revokeObjectURL(url); done(soft); };
        if (typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined') return end(false);
        try {
          const src = "let r='none';try{const g=new OffscreenCanvas(1,1).getContext('webgl',{failIfMajorPerformanceCaveat:true});" +
            "if(g){const i=g.getExtension('WEBGL_debug_renderer_info');r=String(i?g.getParameter(i.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER));" +
            "const l=g.getExtension('WEBGL_lose_context');if(l)l.loseContext();}}catch(e){}postMessage(r);";
          url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
          w = new Worker(url);
        } catch (e) { return end(false); }
        // 'none' = ve vlákně WebGL není (starší prohlížeč): rozhodne až pokus na hlavním vlákně
        w.onmessage = e => { const r = String(e.data); end(r !== 'none' && /swiftshader|llvmpipe|softpipe|software|basic render/i.test(r)); };
        w.onerror = () => end(false);
        ctx.timeout(() => end(false), 2500);   // vlákno neodpovídá (např. zablokované): zkusit WebGL na hlavním vlákně
      }
      function onLost(e) {
        if (dead) return;
        e.preventDefault();
        to2D(); size(true);
      }

      /* ================= částice ================= */
      const nEl = ctx.$('.pc-n'), cEl = ctx.$('.pc-count');
      const rnd = ctx.util.seeded(9);
      let W = 0, H = 0, DPR = 1, N = 0, NB = 0;
      let X, Y, Z, VX, VY, VZ, SX, SY, SZ, SC, AMB, AMM, HX, HY, HZ, K, PH, PTX, PTY, PTZ, ARR, DYN, SIZ;
      // GL: dynamická data teček (x, y, z, jas + 10 × máta), velikosti, doplňky (uzly, signály, vlny), čáry
      const EXMAX = 1400, LMAX = 7000;
      const EX = new Float32Array(EXMAX * 5);
      const LN = new Float32Array(LMAX * 8);
      let exN = 0, lnN = 0;
      // qual: podíl teček podle výkonu zařízení (sníží ho hlídání času snímku, viz budget)
      let qual = 1;
      const NMIN = 6000;
      const wantN = () => {
        const a = innerWidth * innerHeight;
        const n = MODE === 'gl' ? Math.max(innerWidth < 700 ? 16000 : 30000, Math.min(72000, a / 20)) : Math.max(3000, Math.min(9000, a / 145));
        return Math.round(Math.max(Math.min(n, NMIN), n * qual));
      };
      // hlídání výkonu: když výpočet snímku na hlavním vlákně trvá dlouho (nebo snímky chodí pomalu),
      // ubrat tečky; pole zůstanou, jen se zpracovává menší počet a tvar se přepočítá
      let bwSkip = 45, bwN = 0, bwOver = 0;
      function budget(ms, dt) {
        if (RM || N <= NMIN) return;
        if (bwSkip > 0) { bwSkip--; return; }
        bwN++;
        if (ms > 7 || dt > 45) bwOver++;
        if (bwN < 40) return;
        const over = bwOver / bwN;
        bwN = 0; bwOver = 0;
        if (over < 0.5) return;
        qual *= 0.6;
        const n = Math.min(N, wantN());
        if (n >= N) return;
        N = n; NB = Math.round(N * 0.8);
        curKey = ''; skipFF = true; dirty = true; SN = 0; GN = 0;
        if (nEl && intro !== 0) nEl.textContent = fmt(N);
        bwSkip = 30;
      }

      let intro = RM ? 2 : 0;
      let tStart = performance.now();
      let fontOK = false, fontDone = false;
      let curKey = '', curName = 'none', entry = null, act = null, changedAt = -1e9;
      let ox = 0, oy = 0, sw = 0, sh = 0, skipFF = true, lastT = 0, prevSY = scrollY;
      let pX = 0, pY = 0, dodge = 0, clock = 0, hClock = 0, orbRot = 0.6, dirty = true, shown = -1, wordWH = '';
      let pIn = false, pLast = -1e9;
      let introChecked = false, shapeA = 1, cOp = 1, curR = 100;
      const PIV = new Float32Array([0, 0, 0]);
      const TR = new Float32Array(9), TRc = new Float32Array(9), PM = new Float32Array(9);
      let tiltK = 1;

      // smyčka náhodných čísel bez alokací (pro jitter za běhu)
      let rs = 12345;
      const fr = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);

      function alloc() {
        N = wantN();
        NB = Math.round(N * 0.8);   // tvar dostane nejvýš 80 % teček, zbytek je prach v prostoru
        const F = () => new Float32Array(N);
        X = F(); Y = F(); Z = F(); VX = F(); VY = F(); VZ = F(); SX = F(); SY = F(); SZ = F();
        HX = F(); HY = F(); HZ = F(); K = F(); PH = F(); PTX = F(); PTY = F(); PTZ = F(); SIZ = F();
        SC = new Uint8Array(N); AMB = new Uint8Array(N).fill(1); AMM = new Uint8Array(N); ARR = new Uint8Array(N);
        DYN = new Float32Array(N * 4);
        for (let i = 0; i < N; i++) {
          K[i] = 0.007 + rnd() * 0.024; PH[i] = rnd() * 6.283;
          SIZ[i] = 2.4 + rnd() * 0.9;
          AMM[i] = rnd() < 0.1 ? 1 : 0;
          X[i] = rnd() * innerWidth; Y[i] = rnd() * innerHeight; Z[i] = -rnd() * 900;
        }
        home();
        if (gl) {
          gl.bindBuffer(gl.ARRAY_BUFFER, BS); gl.bufferData(gl.ARRAY_BUFFER, SIZ, gl.STATIC_DRAW);
          gl.bindBuffer(gl.ARRAY_BUFFER, BD); gl.bufferData(gl.ARRAY_BUFFER, DYN.byteLength, gl.DYNAMIC_DRAW);
          gl.bindBuffer(gl.ARRAY_BUFFER, BX); gl.bufferData(gl.ARRAY_BUFFER, EX.byteLength, gl.DYNAMIC_DRAW);
          gl.bindBuffer(gl.ARRAY_BUFFER, BL); gl.bufferData(gl.ARRAY_BUFFER, LN.byteLength, gl.DYNAMIC_DRAW);
        }
        if (nEl && intro !== 0) nEl.textContent = fmt(N);
        curKey = ''; skipFF = true; SN = 0; GN = 0;
      }
      // prach: rovnoměrně po obrazovce, ale v různé hloubce (zpětně promítnuto, ať pokryje celé okno)
      function home() {
        const w = innerWidth, h = innerHeight;
        for (let i = 0; i < N; i++) {
          const z = -1500 + Math.pow(rnd(), 0.8) * 1720, s = D / (D - z);
          const sx = rnd() * w, sy = rnd() * h;
          HX[i] = w / 2 + (sx - w / 2) / s; HY[i] = h / 2 + (sy - h / 2) / s; HZ[i] = z;
        }
      }

      function size(force) {
        DPR = Math.min(MODE === 'gl' ? 2 : soft2D ? 1 : 1.5, devicePixelRatio || 1);
        W = innerWidth; H = innerHeight;
        cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
        if (force || !X || Math.abs(N - wantN()) > N * 0.12) alloc();
        else home();
        cache.clear(); curKey = ''; skipFF = true; dirty = true; wordWH = '';
      }

      /* ================= tvary ================= */
      const cache = new Map();
      const off = document.createElement('canvas');
      const og = off.getContext('2d', { willReadFrequently: true });
      const FONT = 'Sora, "Arial Black", Arial, sans-serif';
      const hasLS = 'letterSpacing' in og;
      const WORD = 'niceoneflow', WLS = -0.01;   // jako logo: malými písmeny, „flow“ tyrkysově
      const WH = '#fff', AC = '#0f0';   // bílá = bílé tečky, zelená = mátové tečky
      function font(c, fs, ls) {
        c.font = `800 ${fs}px ${FONT}`;
        if (hasLS) c.letterSpacing = `${ls ? fs * ls : 0}px`;
      }
      const wordPad = () => (innerWidth <= 900 ? 100 : 140);
      function wordFit(w, h) {
        font(og, 100, WLS);
        const m = og.measureText(WORD);
        const asc = m.actualBoundingBoxAscent || 78, desc = m.actualBoundingBoxDescent || 2;
        const L = m.actualBoundingBoxLeft || 0, R = m.actualBoundingBoxRight || m.width;
        const fs = Math.min((100 * w * 0.9) / (L + R), (100 * Math.max(24, h - wordPad())) / (asc + desc));
        const k = fs / 100;
        return { fs, asc: asc * k, desc: desc * k, inkW: (L + R) * k, shift: ((R - L) * k) / 2 };
      }
      function placeCount(w, h) {
        if (!cEl) return;
        const m = wordFit(w, h);
        cEl.style.bottom = 'auto';
        cEl.style.top = Math.round(h / 2 + (m.asc + m.desc) / 2 + 18) + 'px';
        cEl.style.right = Math.max(0, Math.round((w - m.inkW) / 2)) + 'px';
      }
      const wordSlot = ctx.$('.pc-slot-word');
      function sizeWord() {
        const w = wordSlot.clientWidth;
        if (!w) return;
        const ink = Math.min((w * 0.9) / 7.96, innerHeight * 0.3);   // poměr inkoustu „niceoneflow“ v Sora 800
        const hh = Math.round(Math.max(innerHeight * (innerWidth <= 900 ? 0.2 : 0.26), ink + wordPad()));
        if (wordSlot.style.height !== hh + 'px') wordSlot.style.height = hh + 'px';
      }

      function qrModules() {
        const n = 21, r = ctx.util.seeded(5), m = [];
        const fz = (x, y) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
        const f = (x, y) => x >= 0 && x < 7 && y >= 0 && y < 7 && (x === 0 || x === 6 || y === 0 || y === 6 || (x > 1 && x < 5 && y > 1 && y < 5));
        for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
          const z = fz(x, y);
          const on = z ? (f(x, y) || f(x - (n - 7), y) || f(x, y - (n - 7))) : r() > 0.5;
          if (on) m.push([x, y, z]);
        }
        return m;
      }
      const QR = qrModules();
      function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); }
      function spark(c, x, y, R) {
        const k = R * 0.16;
        c.beginPath(); c.moveTo(x, y - R);
        c.quadraticCurveTo(x + k, y - k, x + R, y);
        c.quadraticCurveTo(x + k, y + k, x, y + R);
        c.quadraticCurveTo(x - k, y + k, x - R, y);
        c.quadraticCurveTo(x - k, y - k, x, y - R);
        c.closePath(); c.fill();
      }
      // uzly cesty sedí přesně nad středy sloupců s kroky
      const flowSlot = ctx.$('.pc-slot-flow');
      const stepEls = ctx.$$('.pc-steps > article');
      function flowXs(w) {
        const sl = flowSlot.getBoundingClientRect();
        if (stepEls.length === 4) {
          const rs2 = stepEls.map(a => a.getBoundingClientRect());
          if (Math.abs(rs2[0].top - rs2[3].top) < 4 && rs2[3].left > rs2[0].left) return rs2.map(q => Math.round(q.left + q.width / 2 - sl.left));
        }
        return [0.1, 0.37, 0.63, 0.9].map(f => Math.round(f * w));
      }

      // kresba tvaru do skrytého plátna; info.th = tloušťka tvaru (z), info.lr = délka spojů
      function drawShape(name, w, h) {
        const c = og;
        c.clearRect(0, 0, w, h);
        c.globalCompositeOperation = 'source-over';
        c.fillStyle = WH; c.strokeStyle = WH; c.lineJoin = 'round'; c.lineCap = 'round';
        const cx = w / 2, cy = h / 2;
        const info = { lr: 26, th: 40, mint: 0.08 };
        if (name === 'word') {
          const m = wordFit(w, h);
          font(c, m.fs, WLS);
          c.textAlign = 'left'; c.textBaseline = 'alphabetic';
          const x0 = cx - m.shift, y0 = cy + (m.asc - m.desc) / 2;
          c.fillText(WORD, x0, y0);
          // „flow“ v barvě loga
          const xf = x0 + c.measureText('niceone').width - m.fs * 0.02;
          c.globalCompositeOperation = 'source-atop'; c.fillStyle = AC; c.fillRect(xf, 0, w - xf, h);
          c.globalCompositeOperation = 'source-over';
          info.lr = 20; info.th = 34; info.mint = 0.04;
        } else if (name === 'at') {
          font(c, 100, 0);
          const m = c.measureText('@');
          const asc = m.actualBoundingBoxAscent || 75, desc = m.actualBoundingBoxDescent || 25;
          const fs = Math.min((100 * w * 0.86) / m.width, (100 * h * 0.84) / (asc + desc)), k = fs / 100;
          font(c, fs, 0);
          c.textAlign = 'center'; c.textBaseline = 'alphabetic';
          c.fillText('@', cx, cy + ((asc - desc) * k) / 2);
          // mátový kroužek kolem
          c.strokeStyle = AC; c.lineWidth = Math.max(3, fs * 0.012);
          c.beginPath(); c.arc(cx, cy, Math.min(w, h) * 0.49, 0, 6.283); c.stroke();
          info.lr = 26; info.th = 60; info.mint = 0.12;
        } else if (name === 'invoice') {
          const pw = Math.min(w * 0.62, h * 0.66), ph = pw * 1.32, px = cx - pw / 2, py = cy - ph / 2;
          c.lineWidth = Math.max(4, pw * 0.014);
          c.beginPath();
          c.moveTo(px, py); c.lineTo(px + pw * 0.8, py); c.lineTo(px + pw, py + pw * 0.2); c.lineTo(px + pw, py + ph); c.lineTo(px, py + ph); c.closePath(); c.stroke();
          c.beginPath(); c.moveTo(px + pw * 0.8, py); c.lineTo(px + pw * 0.8, py + pw * 0.2); c.lineTo(px + pw, py + pw * 0.2); c.stroke();
          font(c, pw * 0.1, 0.05); c.textBaseline = 'top'; c.textAlign = 'left';
          c.fillText(W8.inv, px + pw * 0.1, py + pw * 0.1);
          [0.5, 0.34, 0.42, 0.28].forEach((b, i) => c.fillRect(px + pw * 0.1, py + pw * 0.3 + i * pw * 0.07, pw * b, pw * 0.025));
          for (let i = 0; i < 4; i++) {
            const yy = py + pw * 0.66 + i * pw * 0.09;
            c.fillRect(px + pw * 0.1, yy, pw * 0.42, pw * 0.022);
            c.fillRect(px + pw * 0.66, yy, pw * 0.22, pw * 0.022);
          }
          c.fillRect(px + pw * 0.1, py + ph - pw * 0.3, pw * 0.8, Math.max(3, pw * 0.01));
          const amt = cs ? '12 480 Kč' : 'CZK 12,480';
          let fs = pw * 0.13;
          font(c, fs, 0.03);
          const mw = c.measureText(amt).width, max = pw * 0.78;
          if (mw > max) { fs *= max / mw; font(c, fs, 0.03); }
          c.textAlign = 'right'; c.textBaseline = 'middle';
          c.fillText(amt, px + pw * 0.9, py + ph - pw * 0.15);
          // razítko „přečetla AI“: mátový kroužek s jiskrou
          const stx = px + pw * 0.77, sty = py + pw * 0.42;
          c.fillStyle = AC; c.strokeStyle = AC;
          c.lineWidth = Math.max(3, pw * 0.013);
          c.beginPath(); c.arc(stx, sty, pw * 0.095, 0, 6.283); c.stroke();
          spark(c, stx, sty, pw * 0.064);
          info.lr = 24; info.th = 26; info.mint = 0.05;
        } else if (name === 'phone') {
          const ph = h * 0.92, pw = Math.min(w * 0.5, ph * 0.5), px = cx - pw / 2, py = cy - ph / 2;
          c.lineWidth = Math.max(4, pw * 0.022);
          rr(c, px, py, pw, ph, pw * 0.16); c.stroke();
          rr(c, cx - pw * 0.17, py + pw * 0.07, pw * 0.34, pw * 0.08, pw * 0.04); c.fill();
          const q = pw * 0.66, qx = cx - q / 2, qy = py + ph * 0.2, mm = q / 21;
          QR.forEach(([x, y, z]) => { c.fillStyle = z ? AC : WH; c.fillRect(qx + x * mm, qy + y * mm, mm * 0.9, mm * 0.9); });
          c.fillStyle = WH;
          for (let i = 0; i < 3; i++) {
            const yy = qy + q + pw * 0.14 + i * pw * 0.12;
            rr(c, px + pw * 0.14, yy, pw * 0.07, pw * 0.07, 3); c.fill();
            c.fillRect(px + pw * 0.27, yy + pw * 0.025, pw * (0.5 - i * 0.08), pw * 0.025);
          }
          c.fillStyle = AC;
          rr(c, px + pw * 0.12, py + ph - pw * 0.28, pw * 0.76, pw * 0.13, pw * 0.06); c.fill();
          info.lr = 24; info.th = 34; info.mint = 0.05;
        } else if (name === 'flow') {
          const xs = flowXs(w);
          const yAt = x => cy + Math.sin((x / w) * Math.PI * 2.2 + 0.6) * h * 0.17;
          c.lineWidth = Math.max(3, h * 0.012);
          c.beginPath();
          for (let x = xs[0]; x <= xs[3]; x += 4) { const y = yAt(x); if (x === xs[0]) c.moveTo(x, y); else c.lineTo(x, y); }
          c.stroke();
          const r = Math.min(h * 0.29, w * 0.062);
          xs.forEach((x, k) => {
            const y = yAt(x);
            c.clearRect(x - r - 8, y - r - 8, (r + 8) * 2, (r + 8) * 2);
            // mátový prstenec a v něm velké tučné číslo
            c.strokeStyle = AC; c.lineWidth = Math.max(4, r * 0.085);
            c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke();
            // číslo přesně uprostřed kroužku: střed se počítá z inkoustu číslic, ne z šířky znaků
            c.fillStyle = WH;
            const lab = '0' + (k + 1);
            font(c, r * 0.8, 0); c.textAlign = 'left'; c.textBaseline = 'alphabetic';
            const m = c.measureText(lab);
            const L = m.actualBoundingBoxLeft || 0, R = m.actualBoundingBoxRight || m.width;
            const A = m.actualBoundingBoxAscent || r * 0.58, Dd = m.actualBoundingBoxDescent || 0;
            c.fillText(lab, x - (R - L) / 2, y + (A - Dd) / 2);
          });
          c.strokeStyle = WH;
          info.lr = 18; info.th = 0; info.mint = 0.02;   // plochá: číslo a kroužek ve stejné hloubce
        }
        return info;
      }

      const orbR = (w, h) => Math.min(w, Math.max(h, H * 0.36)) * 0.42;

      function keyFor(name, w, h) {
        const txt = name === 'word' || name === 'invoice' || name === 'at' || name === 'flow';
        return name + '|' + Math.round(w) + 'x' + Math.round(h) + '|' + N + (txt ? '|' + (fontOK ? 1 : 0) : '') + (name === 'flow' ? '|' + flowXs(w).join(',') : '');
      }

      // zamíchat kandidáty (x, y, z, barva) a vzít jich nejvýš M
      function finish(tmp, M, r) {
        const c = tmp.length >> 2;
        for (let i = c - 1; i > 0; i--) {
          const j = (r() * (i + 1)) | 0;
          for (let q = 0; q < 4; q++) { const v = tmp[i * 4 + q]; tmp[i * 4 + q] = tmp[j * 4 + q]; tmp[j * 4 + q] = v; }
        }
        const n = Math.min(M, c), P = new Float32Array(n * 3), C = new Uint8Array(n);
        for (let i = 0; i < n; i++) { P[i * 3] = tmp[i * 4]; P[i * 3 + 1] = tmp[i * 4 + 1]; P[i * 3 + 2] = tmp[i * 4 + 2]; C[i] = tmp[i * 4 + 3]; }
        return { P, C, n };
      }

      /* budova ve 3D: tři kvádry z hran a oken, osvětlená okna mátově, pod nimi mřížka země */
      function genBuilding(w, h, M) {
        const s = Math.min(w, h * 0.95), r = ctx.util.seeded(21), tmp = [];
        const put = (x, y, z, c) => tmp.push(x, y, z, c);
        const gy = h * 0.43;
        const B = [[-s * 0.03, s * 0.25, s * 0.22, h * 0.84, 5, 15], [s * 0.255, s * 0.21, s * 0.19, h * 0.5, 4, 8], [-s * 0.315, s * 0.16, s * 0.17, h * 0.3, 2, 5]];
        const sp = 1.15;
        const line = (x1, y1, z1, x2, y2, z2, c) => {
          const L = Math.hypot(x2 - x1, y2 - y1, z2 - z1), n = Math.max(2, Math.round(L / sp));
          for (let k = 0; k <= n; k++) { const u = k / n; put(x1 + (x2 - x1) * u + (r() - 0.5) * 1.2, y1 + (y2 - y1) * u + (r() - 0.5) * 1.2, z1 + (z2 - z1) * u + (r() - 0.5) * 1.2, c); }
        };
        B.forEach(([bx, bw, bd, bh, cols, rows], bi) => {
          const x0 = bx - bw / 2, x1 = bx + bw / 2, z0 = -bd / 2, z1 = bd / 2, y1 = gy, y0 = gy - bh;
          // 12 hran (zdvojené, ať jsou výrazné)
          for (let dd = 0; dd < 2; dd++) {
            const e = dd * 1.6;
            line(x0 - e, y0, z0, x1 + e, y0, z0, 0); line(x0 - e, y0, z1, x1 + e, y0, z1, 0); line(x0, y0, z0 - e, x0, y0, z1 + e, 0); line(x1, y0, z0 - e, x1, y0, z1 + e, 0);
            line(x0 - e, y1, z0, x1 + e, y1, z0, 0); line(x0 - e, y1, z1, x1 + e, y1, z1, 0); line(x0, y1, z0, x0, y1, z1, 0); line(x1, y1, z0, x1, y1, z1, 0);
            line(x0 + e, y0, z0, x0 + e, y1, z0, 0); line(x1 - e, y0, z0, x1 - e, y1, z0, 0); line(x0 + e, y0, z1, x0 + e, y1, z1, 0); line(x1 - e, y0, z1, x1 - e, y1, z1, 0);
          }
          // okna na čtyřech stěnách (vyplněné obdélníčky teček)
          const faces = [[0, z1, bw, cols], [0, z0, bw, cols], [1, x1, bd, Math.max(2, cols - 1)], [1, x0, bd, Math.max(2, cols - 1)]];
          faces.forEach(([ax, pos, fw, fc]) => {
            const gx = fw / fc, gyy = (bh - 14) / rows;
            for (let j = 0; j < rows; j++) for (let i = 0; i < fc; i++) {
              if ((i * 7 + j * 3 + bi) % 5 === 0) continue;
              const lit = (i * 3 + j * 5 + bi * 2) % 7 === 0 ? 1 : 0;
              const u0 = -fw / 2 + i * gx + gx * 0.2, uw = gx * 0.6, v0 = y0 + 8 + j * gyy + gyy * 0.24, vh = gyy * 0.46;
              const nn = Math.max(6, Math.round((uw * vh) / (sp * sp * 1.1)));
              for (let k = 0; k < nn; k++) {
                const u = u0 + r() * uw, v = v0 + r() * vh;
                if (ax === 0) put(bx + u, v, pos, lit); else put(pos, v, u, lit);
              }
            }
          });
          // anténa na nejvyšší věži
          if (bi === 0) { line(bx, y0, 0, bx, y0 - h * 0.07, 0, 0); for (let k = 0; k < 40; k++) put(bx + (r() - 0.5) * 4, y0 - h * 0.07 + (r() - 0.5) * 4, (r() - 0.5) * 4, 1); }
        });
        // země: soustředné elipsy teček
        for (let k = 1; k <= 7; k++) {
          const ra = s * 0.09 * k, n = Math.round(ra * 1.4);
          for (let q = 0; q < n; q++) { const a = (q / n) * 6.283; put(Math.cos(a) * ra * 1.05, gy + 2, Math.sin(a) * ra * 0.75, k === 3 ? 1 : 0); }
        }
        return finish(tmp, M, r);
      }

      /* papírová vlaštovka ve 3D (kontakt „napište nám“): dvě křídla, kýl, ostré hrany,
         tyrkysový přehyb a čárkovaná dráha letu za ní */
      function genPlane(w, h, M) {
        const S = Math.min(w * 0.33, h * 0.42), r = ctx.util.seeded(41), tmp = [];
        const rot = -0.42, cr = Math.cos(rot), sr = Math.sin(rot), ox2 = S * 0.12, oy2 = -S * 0.06;
        const put = (x, y, z, c) => { tmp.push(ox2 + (x * cr - y * sr) * S, oy2 + (x * sr + y * cr) * S, z * S, c); };
        const Nn = [1, 0, 0], TL = [-0.78, 0.04, -0.62], TR = [-0.78, 0.04, 0.62], C0 = [-0.66, 0.02, 0], K0 = [-0.66, 0.3, 0];
        const tri = (A, B, C, n, c) => {
          for (let k = 0; k < n; k++) {
            let u = r(), v = r(); if (u + v > 1) { u = 1 - u; v = 1 - v; }
            put(A[0] + (B[0] - A[0]) * u + (C[0] - A[0]) * v, A[1] + (B[1] - A[1]) * u + (C[1] - A[1]) * v, A[2] + (B[2] - A[2]) * u + (C[2] - A[2]) * v, c);
          }
        };
        const edge = (A, B, n, c) => {
          for (let k = 0; k <= n; k++) {
            const u = k / n, j = 0.004;
            put(A[0] + (B[0] - A[0]) * u + (r() - 0.5) * j, A[1] + (B[1] - A[1]) * u + (r() - 0.5) * j, A[2] + (B[2] - A[2]) * u + (r() - 0.5) * j, c);
          }
        };
        const nE = Math.round(M * 0.07), nF = Math.round(M * 0.16), nT = Math.round(M * 0.06);
        // hrany: obrys křídel a kýlu dvakrát (ať jsou výrazné), přehyb tyrkysově
        for (let d = 0; d < 2; d++) {
          edge(Nn, TL, nE, 0); edge(Nn, TR, nE, 0); edge(TL, C0, (nE * 0.4) | 0, 0); edge(TR, C0, (nE * 0.4) | 0, 0);
          edge(Nn, K0, nE, 0); edge(C0, K0, (nE * 0.25) | 0, 0); edge(Nn, C0, nE, 1);
        }
        // plochy: křídla a kýl řidčeji
        tri(Nn, TL, C0, nF, 0); tri(Nn, TR, C0, nF, 0); tri(Nn, C0, K0, (nF * 0.55) | 0, 0);
        // dráha letu: oblouk zezadu dolů doleva, čárkovaný, tyrkysový
        for (let k = 0; k < nT; k++) {
          const u = r();
          if (((u * 14) | 0) % 2) continue;
          const x = -0.9 - u * 0.95, y = 0.12 + Math.sin(u * 2.6) * 0.26 + u * 0.28;
          put(x + (r() - 0.5) * 0.012, y + (r() - 0.5) * 0.012, (r() - 0.5) * 0.02, 1);
        }
        return finish(tmp, M, r);
      }

      /* žárovka ve 3D (kontakt „Máte nápad na aplikaci?“): skleněná baňka z rotační plochy,
         závit patice, svítící tyrkysové vlákno a krátké paprsky kolem */
      function genBulb(w, h, M) {
        const S = Math.min(w * 0.4, h * 0.5), r = ctx.util.seeded(43), tmp = [];
        const put = (x, y, z, c) => tmp.push(x * S, (y + 0.02) * S, z * S, c);
        const Rg = 0.55, cyg = -0.25;
        const prof = y => {
          if (y < 0.12) { const d = y - cyg; return Math.sqrt(Math.max(0, Rg * Rg - d * d)); }
          if (y < 0.42) { const u = (y - 0.12) / 0.3, r0 = Math.sqrt(Rg * Rg - 0.37 * 0.37); return r0 + (0.25 - r0) * (u * u * (3 - 2 * u)); }
          if (y < 0.74) return 0.25;
          return 0.25 - (y - 0.74) * 2.2;
        };
        const ring = (y, n, c, j) => { const rr = prof(y); for (let k = 0; k < n; k++) { const a = r() * 6.283; put(Math.cos(a) * rr + (r() - 0.5) * j, y + (r() - 0.5) * j, Math.sin(a) * rr + (r() - 0.5) * j, c); } };
        // sklo: body na ploše baňky (rovnoměrně podle obvodu)
        const nG = Math.round(M * 0.3);
        for (let k = 0; k < nG; k++) {
          const y = -0.8 + r() * 1.22, rr = prof(y);
          if (r() > rr / 0.55 + 0.08) { k--; continue; }
          const a = r() * 6.283; put(Math.cos(a) * rr, y, Math.sin(a) * rr, r() < 0.05 ? 1 : 0);
        }
        // patice: hustší kroužky závitu a špička
        for (let q = 0; q < 6; q++) ring(0.46 + q * 0.05, Math.round(M * 0.018), 0, 0.006);
        for (let k = 0; k < Math.round(M * 0.05); k++) ring(0.42 + r() * 0.36, 1, 0, 0.004);
        for (let k = 0; k < Math.round(M * 0.015); k++) { const a = r() * 6.283, d = Math.sqrt(r()) * 0.09; put(Math.cos(a) * d, 0.82, Math.sin(a) * d, 0); }
        // vlákno: dva nosníky a spirála mezi nimi, tyrkysově
        const nF = Math.round(M * 0.15);
        for (let k = 0; k < nF; k++) {
          const u = r();
          if (k % 3 === 0) { const sx = k % 2 ? 0.13 : -0.13; put(sx * (0.6 + 0.4 * (1 - u)), 0.36 - u * 0.58, 0, 1); }
          else { const t = u * 18.85, x = -0.13 + u * 0.26; put(x, -0.22 + Math.sin(t) * 0.045, Math.cos(t) * 0.045, 1); }
        }
        // paprsky kolem baňky
        for (let q = 0; q < 9; q++) {
          const a = -Math.PI + (q / 8) * Math.PI, n = Math.round(M * 0.006);
          for (let k = 0; k < n; k++) { const d = 0.68 + r() * 0.2; put(Math.cos(a) * d * 1.05, cyg + Math.sin(a) * d, (r() - 0.5) * 0.02, 1); }
        }
        return finish(tmp, M, r);
      }

      /* obálka ve 3D (kontakt = napište nám e-mail): přední stěna s klopami, otevřená horní klopa
         vzadu, dopis s řádky vykukující nahoře a tři tyrkysové čáry vlevo jako „odesílá se“ */
      function genEnvelope(w, h, M) {
        const S = Math.min(w * 0.36, h * 0.48), r = ctx.util.seeded(47), tmp = [];
        const put = (x, y, z, c) => tmp.push((x + 0.12) * S, (y + 0.12) * S, z * S, c);
        const line = (x1, y1, z1, x2, y2, z2, n, c) => {
          for (let k = 0; k <= n; k++) { const u = k / n, j = 0.006; put(x1 + (x2 - x1) * u + (r() - 0.5) * j, y1 + (y2 - y1) * u + (r() - 0.5) * j, z1 + (z2 - z1) * u + (r() - 0.5) * j, c); }
        };
        const X = 0.8, T = -0.5, B = 0.5, Zf = 0.06, Zb = -0.06;
        const nE = Math.round(M * 0.035);
        for (let d = 0; d < 2; d++) {
          // přední a zadní obrys
          line(-X, T, Zf, X, T, Zf, nE, 0); line(-X, B, Zf, X, B, Zf, nE, 0); line(-X, T, Zf, -X, B, Zf, nE * 0.6 | 0, 0); line(X, T, Zf, X, B, Zf, nE * 0.6 | 0, 0);
          line(-X, B, Zb, X, B, Zb, nE * 0.6 | 0, 0); line(-X, T, Zb, -X, B, Zb, nE * 0.4 | 0, 0); line(X, T, Zb, X, B, Zb, nE * 0.4 | 0, 0);
          // klopy na přední stěně: od spodních rohů a od horních rohů do středu
          line(-X, B, Zf, 0, 0.02, Zf, nE * 0.7 | 0, 0); line(X, B, Zf, 0, 0.02, Zf, nE * 0.7 | 0, 0);
          line(-X, T, Zf, -0.22, -0.02, Zf, nE * 0.45 | 0, 0); line(X, T, Zf, 0.22, -0.02, Zf, nE * 0.45 | 0, 0);
          // otevřená horní klopa vzadu (trojúhelník nahoru), tyrkysově
          line(-X, T, Zb, 0, -1.02, Zb - 0.05, nE * 0.75 | 0, 1); line(X, T, Zb, 0, -1.02, Zb - 0.05, nE * 0.75 | 0, 1);
        }
        // přední stěna řídce vyplněná (ať působí jako papír)
        for (let k = 0; k < Math.round(M * 0.2); k++) put(-X + r() * 2 * X, T + 0.06 + r() * (B - T - 0.06), Zf, 0);
        // dopis: vykukuje nad horní hranou, s řádky textu
        const Lx = 0.62, Lt = -0.86;
        for (let d = 0; d < 2; d++) { line(-Lx, Lt, 0, Lx, Lt, 0, nE * 0.8 | 0, 0); line(-Lx, Lt, 0, -Lx, T, 0, nE * 0.25 | 0, 0); line(Lx, Lt, 0, Lx, T, 0, nE * 0.25 | 0, 0); }
        for (let q = 0; q < 3; q++) { const y = Lt + 0.1 + q * 0.085, ww = q === 2 ? 0.55 : 0.95; for (let k = 0; k < Math.round(M * 0.02); k++) put(-0.5 + r() * ww, y + (r() - 0.5) * 0.02, 0, 1); }
        // čáry pohybu vlevo
        [[-0.25, 0.42], [0, 0.6], [0.25, 0.36]].forEach(([y, len]) => { for (let k = 0; k < Math.round(M * 0.012); k++) put(-X - 0.14 - r() * len, y + (r() - 0.5) * 0.015, 0, 1); });
        return finish(tmp, M, r);
      }

      /* neuronová koule: tenká skořápka, uzly, oblouky mezi uzly, řídké jádro (jednotkové souřadnice) */
      let ORB = null;
      function orbGraph() {
        if (ORB) return ORB;
        const r = ctx.util.seeded(31), G = 120, ga = Math.PI * (3 - Math.sqrt(5));
        const NP = new Float32Array(G * 3);
        for (let i = 0; i < G; i++) {
          const y = 1 - ((i + 0.5) / G) * 2, rad = Math.sqrt(1 - y * y), th = ga * i + (r() - 0.5) * 0.5;
          NP[i * 3] = Math.cos(th) * rad; NP[i * 3 + 1] = y; NP[i * 3 + 2] = Math.sin(th) * rad;
        }
        // každý uzel se spojí se 3 nejbližšími
        const E = [], seen = new Set();
        for (let i = 0; i < G; i++) {
          const ds = [];
          for (let j = 0; j < G; j++) if (j !== i) {
            const dx = NP[i * 3] - NP[j * 3], dy = NP[i * 3 + 1] - NP[j * 3 + 1], dz = NP[i * 3 + 2] - NP[j * 3 + 2];
            ds.push([dx * dx + dy * dy + dz * dz, j]);
          }
          ds.sort((a, b) => a[0] - b[0]);
          for (let k = 0; k < 3; k++) {
            const j = ds[k][1], key = i < j ? i + '-' + j : j + '-' + i;
            if (!seen.has(key)) { seen.add(key); E.push(i, j); }
          }
        }
        const EN = E.length / 2, SEG = 6;
        // oblouky: body po velké kružnici mezi uzly
        const ARC = new Float32Array(EN * (SEG + 1) * 3);
        for (let e = 0; e < EN; e++) {
          const a = E[e * 2], b = E[e * 2 + 1];
          for (let k = 0; k <= SEG; k++) {
            const u = k / SEG;
            let x = NP[a * 3] * (1 - u) + NP[b * 3] * u, y = NP[a * 3 + 1] * (1 - u) + NP[b * 3 + 1] * u, z = NP[a * 3 + 2] * (1 - u) + NP[b * 3 + 2] * u;
            const l = Math.hypot(x, y, z) || 1;
            const o = (e * (SEG + 1) + k) * 3;
            ARC[o] = x / l; ARC[o + 1] = y / l; ARC[o + 2] = z / l;
          }
        }
        // sousedé: uzel → hrany
        const ADJ = Array.from({ length: G }, () => []);
        for (let e = 0; e < EN; e++) { ADJ[E[e * 2]].push(e); ADJ[E[e * 2 + 1]].push(e); }
        ORB = { G, NP, E: Int32Array.from(E), EN, SEG, ARC, ADJ, NW: new Float32Array(G * 3), AW: new Float32Array(ARC.length), NF: new Float32Array(G) };
        return ORB;
      }
      function genOrb(M) {
        const O = orbGraph(), r = ctx.util.seeded(3), tmp = [], ga = Math.PI * (3 - Math.sqrt(5));
        const put = (x, y, z, c) => tmp.push(x, y, z, c);
        // skořápka
        const S1 = Math.round(M * 0.42);
        for (let i = 0; i < S1; i++) {
          const y = 1 - ((i + 0.5) / S1) * 2, rad = Math.sqrt(1 - y * y), th = ga * i;
          const k = 1 + (r() - 0.5) * 0.025;
          put(Math.cos(th) * rad * k, y * k, Math.sin(th) * rad * k, r() < 0.06 ? 1 : 0);
        }
        // oblouky (spoje z teček)
        const S2 = Math.round(M * 0.3), per = Math.max(1, Math.round(S2 / O.EN));
        for (let e = 0; e < O.EN; e++) {
          const a = O.E[e * 2], b = O.E[e * 2 + 1];
          for (let k = 0; k < per; k++) {
            const u = r();
            let x = O.NP[a * 3] * (1 - u) + O.NP[b * 3] * u, y = O.NP[a * 3 + 1] * (1 - u) + O.NP[b * 3 + 1] * u, z = O.NP[a * 3 + 2] * (1 - u) + O.NP[b * 3 + 2] * u;
            const l = (Math.hypot(x, y, z) || 1) / (1.005 + (r() - 0.5) * 0.012);
            put(x / l + (r() - 0.5) * 0.006, y / l + (r() - 0.5) * 0.006, z / l + (r() - 0.5) * 0.006, r() < 0.45 ? 1 : 0);
          }
        }
        // shluky kolem uzlů
        const S3 = Math.round(M * 0.13), pn = Math.max(1, Math.round(S3 / O.G));
        for (let g = 0; g < O.G; g++) for (let k = 0; k < pn; k++) {
          const d = Math.pow(r(), 1.6) * 0.055, a = r() * 6.283, b = Math.acos(2 * r() - 1);
          put(O.NP[g * 3] + Math.sin(b) * Math.cos(a) * d, O.NP[g * 3 + 1] + Math.cos(b) * d, O.NP[g * 3 + 2] + Math.sin(b) * Math.sin(a) * d, 1);
        }
        // řídké jádro a vnitřní spoje ke středu
        const S4 = M - tmp.length / 4;
        for (let i = 0; i < S4; i++) {
          if (i % 3 === 0) {
            const g = (r() * O.G) | 0, u = Math.pow(r(), 0.7) * 0.92;
            put(O.NP[g * 3] * u, O.NP[g * 3 + 1] * u, O.NP[g * 3 + 2] * u, 0);
          } else {
            const d = Math.pow(r(), 0.5) * 0.55, a = r() * 6.283, b = Math.acos(2 * r() - 1);
            put(Math.sin(b) * Math.cos(a) * d, Math.cos(b) * d, Math.sin(b) * Math.sin(a) * d, r() < 0.15 ? 1 : 0);
          }
        }
        return finish(tmp, M, r);
      }

      function sample(name, w, h, tg, key) {
        if (cache.has(key)) return cache.get(key);
        let res = null, mask = null, mw = 0, mh = 0, lr = 26, extra = null;
        let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
        if (name === 'orb' || name === 'brain') {
          res = genOrb(Math.round(NB * 0.92));
          const R = orbR(w, h);
          minX = w / 2 - R * 1.1; maxX = w / 2 + R * 1.1; minY = h / 2 - R * 1.1; maxY = h / 2 + R * 1.1;
          extra = { unit: true };
        } else if (name === 'halo') {
          // proud teček kolem ukázky aplikace: SX = poloha na obvodu, SY = vzdálenost od okraje
          const M = Math.round(NB * 0.62), r = ctx.util.seeded(17), rc = 14;
          const a = Math.max(1, w - 2 * rc), b = Math.max(1, h - 2 * rc), q = (Math.PI * rc) / 2;
          const per = 2 * a + 2 * b + 4 * q;
          const P = new Float32Array(M * 3), C = new Uint8Array(M);
          for (let i = 0; i < M; i++) {
            const d = r() < 0.42 ? 1 + r() * 6 : 6 + Math.pow(r(), 2.2) * 80;
            P[i * 3] = r() * per; P[i * 3 + 1] = d; P[i * 3 + 2] = (r() - 0.5) * (6 + d * 0.5);
            C[i] = d < 8 ? (r() < 0.55 ? 1 : 0) : (r() < 0.2 ? 1 : 0);
          }
          res = { P, C, n: M };
          extra = { halo: { w, h, rc, a, b, q, per } };
          minX = -60; minY = -60; maxX = w + 60; maxY = h + 60;
          lr = 22;
        } else if (name === 'building') {
          res = genBuilding(w, h, NB);
          lr = 22;
        } else if (name === 'plane') {
          res = genPlane(w, h, NB);
          lr = 22;
        } else if (name === 'envelope') {
          res = genEnvelope(w, h, NB);
          lr = 22;
        } else if (name === 'bulb') {
          res = genBulb(w, h, NB);
          lr = 22;
        } else {
          const ow = Math.max(2, Math.round(w)), oh = Math.max(2, Math.round(h));
          off.width = ow; off.height = oh;
          const info = drawShape(name, ow, oh);
          lr = info.lr;
          const data = og.getImageData(0, 0, ow, oh).data;
          mask = new Uint8Array(ow * oh); mw = ow; mh = oh;
          let filled = 0;
          for (let k = 0, q = 3; k < ow * oh; k++, q += 4) {
            const al = data[q];
            if (al > 128) filled++;
            if (al > 24) mask[k] = 1;
          }
          const step = Math.max(1.05, Math.sqrt(filled / (NB * 0.96)));
          const r = ctx.util.seeded(11), tmp = [];
          // je bod na okraji tvaru? (okraj svítí víc, výplň méně: písmo je ostré a čitelné)
          const ea = Math.max(1.5, step * 1.1);
          const al = (x, y) => (x < 0 || y < 0 || x >= ow || y >= oh ? 0 : data[((y | 0) * ow + (x | 0)) * 4 + 3]);
          for (let y = step / 2; y < oh; y += step) for (let x = step / 2; x < ow; x += step) {
            const o = ((y | 0) * ow + (x | 0)) * 4;
            if (data[o + 3] > 128) {
              const acc = data[o] < 128 ? 1 : (r() < info.mint ? 1 : 0);
              const edge = al(x - ea, y) < 100 || al(x + ea, y) < 100 || al(x, y - ea) < 100 || al(x, y + ea) < 100 ? 2 : 0;
              // přední plocha, zadní plocha (tloušťka) a pár teček mezi nimi
              const q = r(), z = q < 0.74 ? (r() - 0.5) * 1.5 : q < 0.9 ? -info.th : -r() * info.th;
              tmp.push(x + (r() - 0.5) * step * 0.3 - ow / 2, y + (r() - 0.5) * step * 0.3 - oh / 2, z, acc | edge);
            }
          }
          res = finish(tmp, NB, r);
        }
        if (!extra) {
          const P = res.P;
          for (let i = 0; i < res.n; i++) {
            const x = P[i * 3] + w / 2, y = P[i * 3 + 1] + h / 2;
            if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
          }
          if (!res.n) { minX = minY = 0; maxX = w; maxY = h; }
        }
        const e = Object.assign({ name, pts: res.P, col: res.C, n: res.n, mask, mw, mh, lr, w, h, minX, minY, maxX, maxY }, extra || {});
        cache.set(key, e);
        return e;
      }

      function setShape(tg, name) {
        const w = tg ? tg.r.width : 0, h = tg ? tg.r.height : 0;
        const key = name === 'none' ? 'none' : keyFor(name, w, h);
        if (key === curKey) return;
        const was = curName;
        curKey = key; curName = name;
        entry = name === 'none' ? null : sample(name, w, h, tg, key);
        const P = entry ? entry.pts : null, C = entry ? entry.col : null, n = entry ? entry.n : 0;
        const shift = (rnd() * N) | 0;
        const kick = !RM && was !== name && was !== 'none';
        for (let k = 0; k < N; k++) {
          const i = (k + shift) % N;
          if (k < n) { SX[i] = P[k * 3]; SY[i] = P[k * 3 + 1]; SZ[i] = P[k * 3 + 2]; SC[i] = C[k]; AMB[i] = 0; }
          else AMB[i] = 1;
          ARR[i] = 0;
          // přelet prostorem: tečky vyletí k divákovi nebo do hloubky
          if (kick) VZ[i] += (fr() - 0.3) * 26;
        }
        skipFF = true; dirty = true; changedAt = performance.now(); SN = 0; GN = 0;
      }

      /* aktivní je tvar, jehož slot (nebo ukázka aplikace) je nejvíc vidět (jako u čtyřky) */
      const T = [
        ['.pc-slot-word', 'word', null], ['.pc-s-work .pc-slot', 'building', [20, 70]], ['.pc-s-monty .pc-slot', 'invoice', [-70, 0]],
        ['.pc-s-monty .pc-mw', 'halo', null], ['.pc-s-ff .pc-slot', 'phone', [-70, 0]], ['.pc-s-ff .pc-mw', 'halo', null],
        ['.pc-slot-flow', 'flow', null], ['.pc-s-about .pc-slot', 'brain', [20, 70]], ['.pc-s-contact .pc-slot', 'envelope', [20, -10]]
      ].map(([sel, shape, ext]) => ({ el: ctx.$(sel), shape, ext, r: null, c: null, s: 0, cap: null })).filter(o => o.el);
      function pick() {
        const top = 84, bot = H - 70, capA = Math.max(1, (bot - top) * W * 0.5);
        let best = null, bs = 0;
        for (const o of T) {
          const r = o.el.getBoundingClientRect();
          o.r = r; o.c = null;
          let y0 = r.top;
          if (o.ext) {
            const q = o.el.parentElement.getBoundingClientRect();
            if (q.width - r.width >= 40) {
              o.c = { top: q.top + o.ext[0], bottom: q.bottom + o.ext[1] };
              y0 = Math.min(Math.max(r.top, 96), Math.max(96, H - 72 - r.height));
              y0 = Math.min(Math.max(y0, o.c.top), Math.max(o.c.top, o.c.bottom - r.height));
            }
          }
          const vh = Math.min(y0 + r.height, bot) - Math.max(y0, top), vw = Math.min(r.right, W) - Math.max(r.left, 0);
          o.s = vh > 0 && vw > 0 ? (vh * vw) / Math.max(1, Math.min(r.width * r.height, capA)) : 0;
          if (o.shape === 'halo') o.s *= 0.8;
          const pad = o.shape === 'word' ? wordPad() / 2 : 0;
          o.s *= Math.max(0, 1 - 6 * Math.max(0, (92 - y0 - pad) / Math.max(1, r.height - 2 * pad)));
          if (o.s > bs) { bs = o.s; best = o; }
        }
        if (act && act.s > 0.04 && best !== act && bs < act.s + 0.08) return act;
        return bs > 0.04 ? best : null;
      }
      function anchorY(o) {
        const r = o.r, c = o.c;
        if (!c || !entry) return r.top;
        const lo = 96 - entry.minY, hi = H - 72 - entry.maxY;
        const y = lo <= hi ? Math.min(Math.max(r.top, lo), hi) : Math.min(Math.max(r.top, hi), lo);
        const slo = c.top - entry.minY, shi = c.bottom - entry.maxY;
        return slo <= shi ? Math.min(Math.max(y, slo), shi) : r.top;
      }

      /* ================= rotace ================= */
      // matice R = Rx(pitch) · Ry(yaw), po řádcích
      function rotM(yaw, pitch, o) {
        const c = Math.cos(yaw), s = Math.sin(yaw), cb = Math.cos(pitch), sb = Math.sin(pitch);
        o[0] = c; o[1] = 0; o[2] = s;
        o[3] = sb * s; o[4] = cb; o[5] = -sb * c;
        o[6] = -cb * s; o[7] = sb; o[8] = cb * c;
      }
      // natočení tvaru v čase (pomalé kývání ukazuje, že má hloubku)
      function pose(name, tm) {
        let yaw = 0, pitch = 0;
        if (name === 'orb' || name === 'brain') { yaw = orbRot; pitch = 0.32; }
        else if (name === 'building') { yaw = -0.5 + Math.sin(tm * 0.22) * 0.34; pitch = -0.2; }
        else if (name === 'invoice') { yaw = -0.22 + Math.sin(tm * 0.33) * 0.13; pitch = -0.06; }
        else if (name === 'phone') { yaw = 0.24 + Math.sin(tm * 0.3) * 0.22; pitch = -0.05; }
        else if (name === 'at') { yaw = Math.sin(tm * 0.4) * 0.45; }
        else if (name === 'envelope') { yaw = -0.3 + Math.sin(tm * 0.32) * 0.3; pitch = -0.1 + Math.sin(tm * 0.45) * 0.04; }
        else if (name === 'bulb') { yaw = Math.sin(tm * 0.3) * 0.5; pitch = -0.14; }
        else if (name === 'plane') { yaw = -0.38 + Math.sin(tm * 0.35) * 0.32; pitch = 0.22 + Math.sin(tm * 0.5) * 0.07; }
        else if (name === 'word') { yaw = Math.sin(tm * 0.25) * 0.05; }
        rotM(yaw, pitch, PM);
      }

      /* ================= myš: výbuch a gravitace ================= */
      const SHMAX = 4;
      const SHX = new Float32Array(SHMAX), SHY = new Float32Array(SHMAX), SHT = new Float32Array(SHMAX), SHS = new Float32Array(SHMAX), SHR = new Float32Array(SHMAX), SHD = new Float32Array(SHMAX);
      const SR0 = new Float32Array(SHMAX), SR1 = new Float32Array(SHMAX);
      let shI = 0;
      function shock(x, y, S, R, dur) {
        if (RM) return;
        const k = shI++ % SHMAX;
        SHX[k] = x; SHY[k] = y; SHT[k] = performance.now(); SHS[k] = S; SHR[k] = R; SHD[k] = dur; SR0[k] = 0;
      }
      let dOn = false, dX = 0, dY = 0, dT = 0, hold = false, gS = 0, gR = 0;
      // podržení: tečky se točí kolem kurzoru; když se jich u něj nahromadí dost, shluk vybuchne
      // a tečky se samy vrátí na svá místa (táhne je zpátky jejich pružina)
      const CORE = 60;
      // čtvrtina všech teček (nad nápisem asi po 2,5 s); kde je teček málo, stačí po 4,5 s desetina
      const NEED = () => Math.round(N * (performance.now() - dT > 4750 ? 0.1 : 0.26));
      let charge = 0;
      function blast() {
        const p = ctx.pointer, R = Math.min(900, Math.max(W, H) * 0.6);
        shock(p.x, p.y, 34, R, 950);
        shock(p.x, p.y, 14, R * 0.45, 520);
        hold = false; dOn = false; gS = 0; charge = 0;
        root.classList.remove('pc-grab');
      }
      function endHold(explode) {
        if (hold) {
          shock(ctx.pointer.x, ctx.pointer.y, 9, gR * 1.15, 320);
          root.classList.remove('pc-grab');
        } else if (explode && dOn) shock(dX, dY, 21, Math.min(560, Math.max(W, H) * 0.42), 700);
        dOn = false; hold = false;
      }
      ctx.on(root, 'pointerdown', e => {
        if (e.pointerType === 'touch' || e.button !== 0) return;
        curEl.classList.add('down');
        if (RM) return;
        const it = e.target.closest && e.target.closest('a,button,[data-go],input,textarea,select,label');
        // na tlačítku jen malý záblesk, tlačítko funguje dál
        if (it) { shock(e.clientX, e.clientY, 6, 170, 380); return; }
        dOn = true; hold = false; dX = e.clientX; dY = e.clientY; dT = performance.now();
      });
      ctx.on(window, 'pointermove', e => {
        if (e.pointerType === 'touch') return;
        const el = e.target;
        pIn = !(el && el.closest && el.closest('.nof-bar,.nof-show'));
        pLast = performance.now();
        // tah myší před podržením = výběr textu: žádný výbuch ani gravitace
        if (dOn && !hold && Math.hypot(e.clientX - dX, e.clientY - dY) > 8) dOn = false;
        // ukázka aplikace: světlo a okraj u myši
        const mw = el && el.closest ? el.closest('.pc-mw') : null;
        if (mw !== curMw) { if (curMw) curMw.classList.remove('on'); if (mw) mw.classList.add('on'); curMw = mw; }
        if (mw) { const q = mw.getBoundingClientRect(); mw.style.setProperty('--mx', Math.round(e.clientX - q.left) + 'px'); mw.style.setProperty('--my', Math.round(e.clientY - q.top) + 'px'); }
      }, { passive: true });
      let curMw = null;
      ctx.on(window, 'pointerup', e => { curEl.classList.remove('down'); if (e.pointerType === 'touch') return; endHold(true); });
      ctx.on(window, 'pointercancel', () => { curEl.classList.remove('down'); endHold(false); });
      ctx.on(document.documentElement, 'mouseleave', () => { pIn = false; });
      ctx.on(window, 'blur', () => { pIn = false; endHold(false); });
      ctx.on(window, 'resize', () => { sizeWord(); if (started) size(); });

      /* ================= pohyb ================= */
      let hxo = 0, hyo = 0, hnx = 0, hny = 0;
      // bod na obvodu zaobleného obdélníku (u = poloha na obvodu, d = odstup ven)
      function perim(Hh, u, d) {
        const per = Hh.per, a = Hh.a, b = Hh.b, q = Hh.q, rc = Hh.rc, w = Hh.w, h = Hh.h;
        u = u % per; if (u < 0) u += per;
        let x, y, ang = 0, cx = 0, cy = 0, arc = false;
        if (u < a) { x = rc + u; y = 0; hnx = 0; hny = -1; }
        else if ((u -= a) < q) { arc = true; ang = -1.5708 + u / rc; cx = w - rc; cy = rc; }
        else if ((u -= q) < b) { x = w; y = rc + u; hnx = 1; hny = 0; }
        else if ((u -= b) < q) { arc = true; ang = u / rc; cx = w - rc; cy = h - rc; }
        else if ((u -= q) < a) { x = w - rc - u; y = h; hnx = 0; hny = 1; }
        else if ((u -= a) < q) { arc = true; ang = 1.5708 + u / rc; cx = rc; cy = h - rc; }
        else if ((u -= q) < b) { x = 0; y = h - rc - u; hnx = -1; hny = 0; }
        else { u -= b; arc = true; ang = 3.1416 + u / rc; cx = rc; cy = rc; }
        if (arc) { hnx = Math.cos(ang); hny = Math.sin(ang); x = cx + hnx * rc; y = cy + hny * rc; }
        // nahoře a dole užší (nahoře lišta, dole popisek)
        const dd = d * (1 - 0.4 * Math.max(0, -hny) - 0.6 * Math.max(0, hny));
        hxo = x + hnx * dd; hyo = y + hny * dd;
      }

      function update(dt, sd, now) {
        const f = RM ? 1 : Math.min(2.5, dt / 16.7), damp = Math.pow(0.86, f);
        if (!RM) { clock += dt * 0.001; hClock += dt * 0.001; orbRot += dt * (intro === 0 ? 0.0012 : 0.00028); }
        const p = ctx.pointer;
        const e = entry, txt = !!(e && e.mask), halo = e && e.halo ? e.halo : null, unit = !!(e && e.unit);
        const still = now - pLast > 700;
        dodge += ((pIn && !RM && !hold ? (still ? (txt ? 0 : 0.15) : 1) : 0) - dodge) * Math.min(1, 0.1 * f);
        const dg = dodge, MR = txt ? 80 : 120, MR2 = MR * MR, mx = p.x, my = p.y;
        if (e) pose(curName, clock);
        const m0 = PM[0], m1 = PM[1], m2 = PM[2], m3 = PM[3], m4 = PM[4], m5 = PM[5], m6 = PM[6], m7 = PM[7], m8 = PM[8];
        const sc = unit ? curR : 1, ccx = ox + sw / 2, ccy = oy + sh / 2;
        // tvar přilétá z hloubky
        const za = RM ? 0 : Math.max(0, 1 - (now - changedAt) / 1150), zoff = -1000 * za * za * za;
        // rázové vlny: poloměr teď a v minulém snímku
        let anyS = false;
        for (let k = 0; k < SHMAX; k++) {
          const u = (now - SHT[k]) / SHD[k];
          if (SHD[k] > 0 && u >= 0 && u < 1) { SR0[k] = SR1[k]; SR1[k] = SHR[k] * (1 - (1 - u) * (1 - u)); anyS = true; if (SR0[k] > SR1[k]) SR0[k] = 0; }
          else { SR1[k] = -1; SR0[k] = -1; }
        }
        // gravitace při podržení
        if (hold) { const u = Math.min(1, (now - dT - 250) / 1800); gS = Math.min(1, gS + 0.06 * f); gR = 150 + 520 * u * (2 - u); }
        else gS = Math.max(0, gS - 0.2 * f);
        const gx = p.x, gy = p.y, gR2 = gR * gR, gOn = gS > 0.002;
        let caught = 0;
        const sa = shapeA;
        for (let i = 0; i < N; i++) {
          let tx, ty, tz, al, mint, bright = 1, gd = 1;
          const amb = AMB[i], ph = PH[i];
          if (amb) {
            if (sd) {
              // prach se posouvá s rolováním (vzdálený pomaleji) a dokola se vrací do okna
              const s = D / (D - HZ[i]), span = (H + 120) / s, lo = H / 2 - span / 2;
              let hy = (HY[i] - sd * 0.7 - lo) % span;
              if (hy < 0) hy += span;
              HY[i] = hy + lo;
            }
            tx = HX[i] + Math.sin(clock * 0.25 + ph) * 22;
            ty = HY[i] + Math.cos(clock * 0.2 + ph * 1.3) * 22;
            tz = HZ[i];
            mint = AMM[i];
            al = (0.1 + 0.26 * (ph / 6.283)) * (mint ? 1.4 : 1);
          } else if (halo) {
            // proud podél okraje: blízko okraje rychleji
            const d = SY[i], v = (40 + 150 * Math.max(0, 1 - d / 36)) * (0.7 + 0.6 * (ph / 6.283));
            perim(halo, SX[i] + hClock * v, d);
            tx = ox + hxo; ty = oy + hyo; tz = SZ[i] + zoff * (0.4 + ph / 10.5);
            const ex = tx - mx, ey = ty - my, md = ex * ex + ey * ey;
            if (pIn && md < 52900) { const k = 1 - Math.sqrt(md) / 230; bright = 1 + 2.4 * k * k; if (!RM) { tx += hnx * 16 * k; ty += hny * 16 * k; } }
            if (act && act.cap) { const c = act.cap, lx = hxo, ly = hyo; if (lx > c[0] && lx < c[2] && ly > c[1] && ly < c[3]) bright = 0.08; }
            mint = SC[i];
            al = (d < 8 ? 0.62 : 0.42) * sa;
          } else {
            const lx = SX[i] * sc, ly = SY[i] * sc, lz = SZ[i] * sc;
            tx = ccx + m0 * lx + m1 * ly + m2 * lz;
            ty = ccy + m3 * lx + m4 * ly + m5 * lz;
            tz = m6 * lx + m7 * ly + m8 * lz + zoff * (0.4 + ph / 10.5);
            if (!txt && !RM) { tx += Math.sin(clock * 1.3 + ph) * 0.6; ty += Math.cos(clock * 1.1 + ph) * 0.6; }
            const c = SC[i];
            mint = c & 1;
            al = (txt ? (c & 2 ? (mint ? 1 : 0.9) : (mint ? 0.52 : 0.4)) : (mint ? 0.66 : 0.5)) * sa;
          }
          let x, y, z;
          if (RM) { x = tx; y = ty; z = tz; VX[i] = VY[i] = VZ[i] = 0; ARR[i] = 1; }
          else {
            x = X[i]; y = Y[i]; z = Z[i];
            if (!skipFF) { x += tx - PTX[i]; y += ty - PTY[i]; z += tz - PTZ[i]; }
            let kk = K[i];
            let ax = 0, ay = 0, az = 0;
            if (dg > 0.01) {
              const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy;
              if (d2 < MR2 && d2 > 0.01) { const d = Math.sqrt(d2), k = 1 - d / MR, q = (k * k * 5.5 * dg) / d; ax += dx * q; ay += dy * q; }
            }
            if (anyS) {
              for (let k = 0; k < SHMAX; k++) {
                if (SR1[k] < 0) continue;
                const ex = x - SHX[k], ey = y - SHY[k], d = Math.sqrt(ex * ex + ey * ey) + 0.01;
                if (d >= SR0[k] && d < SR1[k]) {
                  const q = 1 - d / SHR[k], imp = SHS[k] * q * Math.sqrt(q) * (0.55 + 0.9 * (ph / 6.283));
                  VX[i] += (ex / d) * imp; VY[i] += (ey / d) * imp; VZ[i] += (ph / 6.283 - 0.3) * imp * 2.2;
                }
              }
            }
            if (gOn) {
              const dx = gx - x, dy = gy - y, d2 = dx * dx + dy * dy;
              if (d2 < gR2) {
                const d = Math.sqrt(d2) + 0.01, q = 1 - d / gR, k = gS * Math.sqrt(q), pull = d > 34 + ph * 9 ? 1.5 : -0.9;
                ax += (dx / d) * pull * k * 1.4 - (dy / d) * k * 1.3;
                ay += (dy / d) * pull * k * 1.4 + (dx / d) * k * 1.3;
                az += (60 + ph * 12 - z) * 0.01 * k;
                kk *= 1 - k * 0.97;
                gd = 1 - 0.72 * k;   // hustý shluk by se slil do bílé, proto tečky v něm ztlumit
                if (d < CORE) caught++;
              }
            }
            ax += (tx - x) * kk; ay += (ty - y) * kk; az += (tz - z) * kk;
            const vx = (VX[i] + ax * f) * damp, vy = (VY[i] + ay * f) * damp, vz = (VZ[i] + az * f) * damp;
            VX[i] = vx; VY[i] = vy; VZ[i] = vz;
            x += vx * f; y += vy * f; z += vz * f;
            if (z > D * 0.62) { z = D * 0.62; VZ[i] = 0; }
            const ex = tx - x, ey = ty - y;
            ARR[i] = ex * ex + ey * ey < 64 ? 1 : 0;
            // rychlé tečky víc září (výbuch, přelet)
            const v2 = vx * vx + vy * vy + vz * vz * 0.3;
            if (v2 > 4) bright += Math.min(1.2, (Math.sqrt(v2) - 2) * 0.08);
          }
          X[i] = x; Y[i] = y; Z[i] = z; PTX[i] = tx; PTY[i] = ty; PTZ[i] = tz;
          const o = i * 4;
          DYN[o] = x; DYN[o + 1] = y; DYN[o + 2] = z; DYN[o + 3] = Math.min(4.9, al * bright * gd) + (mint ? 10 : 0);
        }
        skipFF = false;
        if (hold) charge = Math.min(1, caught / NEED());
        else charge = Math.max(0, charge - 0.05 * f);
      }

      /* ================= spoje mezi blízkými tečkami ================= */
      let STEP = 30, SEGMAX = 4200;
      let head = new Int32Array(1), nxt = new Int32Array(1), gc = 0, gr = 0, LR = 26, nodes = 0;
      function grid() {
        LR = entry ? entry.lr : 26;
        gc = Math.ceil(W / LR) + 1; gr = Math.ceil(H / LR) + 1;
        const cells = gc * gr;
        if (head.length < cells) head = new Int32Array(cells);
        head.fill(-1, 0, cells);
        if (nxt.length !== N) nxt = new Int32Array(N);
        nodes = 0;
        if (!entry || entry.unit) return;
        STEP = Math.max(3, Math.round(entry.n / (MODE === 'gl' ? 1500 : 700)));
        for (let i = 0; i < N; i += STEP) {
          if (AMB[i] || !ARR[i]) continue;
          const x = X[i], y = Y[i];
          if (x < 0 || y < 0 || x >= W || y >= H) continue;
          const c = ((x / LR) | 0) + ((y / LR) | 0) * gc;
          nxt[i] = head[c]; head[c] = i; nodes++;
        }
      }
      // u tvarů s písmem vede spoj jen tam, kde je tvar vyplněný (podle polohy v kresbě, ne na obrazovce)
      function okLink(i, j) {
        const m = entry.mask;
        if (!m) return true;
        const x = ((SX[i] + SX[j]) * 0.5 + entry.mw / 2) | 0, y = ((SY[i] + SY[j]) * 0.5 + entry.mh / 2) | 0;
        return x >= 0 && y >= 0 && x < entry.mw && y < entry.mh && m[y * entry.mw + x] === 1;
      }
      function pushL(x1, y1, z1, x2, y2, z2, a) {
        if (lnN >= LMAX) return;
        const o = lnN * 8;
        LN[o] = x1; LN[o + 1] = y1; LN[o + 2] = z1; LN[o + 3] = a;
        LN[o + 4] = x2; LN[o + 5] = y2; LN[o + 6] = z2; LN[o + 7] = a;
        lnN++;
      }
      function pushX(x, y, z, a, mint, s) {
        if (exN >= EXMAX) return;
        const o = exN * 5;
        EX[o] = x; EX[o + 1] = y; EX[o + 2] = z; EX[o + 3] = Math.min(4.9, a) + (mint ? 10 : 0); EX[o + 4] = s;
        exN++;
      }
      function links() {
        if (nodes < 2) return;
        const L2 = LR * LR, sa = shapeA, base = (entry.mask ? 0.22 : 0.34) * sa;
        let segs = 0;
        scan: for (let cy = 0; cy < gr; cy++) {
          for (let cx = 0; cx < gc; cx++) {
            for (let i = head[cx + cy * gc]; i !== -1; i = nxt[i]) {
              // nejvýš 3 spoje z jedné tečky, ať síť zůstane vzdušná a rozprostře se po celém tvaru
              let own = 0;
              link: for (let oy2 = 0; oy2 <= 1; oy2++) for (let ox2 = -1; ox2 <= 1; ox2++) {
                if (oy2 === 0 && ox2 < 0) continue;
                const nx = cx + ox2, ny = cy + oy2;
                if (nx < 0 || nx >= gc || ny >= gr) continue;
                for (let j = head[nx + ny * gc]; j !== -1; j = nxt[j]) {
                  if (oy2 === 0 && ox2 === 0 && j <= i) continue;
                  const dx = X[j] - X[i], dy = Y[j] - Y[i], d2 = dx * dx + dy * dy;
                  if (d2 > L2 || !okLink(i, j)) continue;
                  const k = 1 - d2 / L2;
                  pushL(X[i], Y[i], Z[i], X[j], Y[j], Z[j], base * k);
                  if (++segs >= SEGMAX) break scan;
                  if (++own >= 3) break link;
                }
              }
            }
          }
        }
      }

      /* ================= signály po spojích (bez alokací) ================= */
      const SMAX = 70;
      const S_A = new Int32Array(SMAX), S_B = new Int32Array(SMAX), S_P = new Int32Array(SMAX), S_H = new Int32Array(SMAX);
      const S_T = new Float32Array(SMAX), S_V = new Float32Array(SMAX);
      let SN = 0;
      function sDel(k) { SN--; S_A[k] = S_A[SN]; S_B[k] = S_B[SN]; S_P[k] = S_P[SN]; S_H[k] = S_H[SN]; S_T[k] = S_T[SN]; S_V[k] = S_V[SN]; }
      function nbr(a, prev) {
        const cx = (X[a] / LR) | 0, cy = (Y[a] / LR) | 0, L2 = LR * LR;
        const dx0 = prev < 0 ? 0 : X[a] - X[prev], dy0 = prev < 0 ? 0 : Y[a] - Y[prev];
        const dl = Math.sqrt(dx0 * dx0 + dy0 * dy0) || 1;
        let pickJ = -1, sum = 0;
        for (let yy = cy - 1; yy <= cy + 1; yy++) {
          if (yy < 0 || yy >= gr) continue;
          for (let xx = cx - 1; xx <= cx + 1; xx++) {
            if (xx < 0 || xx >= gc) continue;
            for (let j = head[xx + yy * gc]; j !== -1; j = nxt[j]) {
              if (j === a || j === prev) continue;
              const ex = X[j] - X[a], ey = Y[j] - Y[a], d2 = ex * ex + ey * ey;
              if (d2 > L2 || d2 < 9 || !okLink(a, j)) continue;
              const cosv = prev < 0 ? 0 : (ex * dx0 + ey * dy0) / (Math.sqrt(d2) * dl);
              const wgt = cosv < -0.2 ? 0.1 : 1 + cosv * 3;
              sum += wgt;
              if (Math.random() * sum < wgt) pickJ = j;
            }
          }
        }
        return pickJ;
      }
      function pulses(f) {
        if (RM || !entry || entry.unit) { SN = 0; return; }
        for (let k = SN - 1; k >= 0; k--) {
          const a = S_A[k], b = S_B[k];
          if (AMB[a] || AMB[b]) { sDel(k); continue; }
          S_T[k] += S_V[k] * f;
          if (S_T[k] >= 1) {
            if (--S_H[k] <= 0 || !ARR[b]) { sDel(k); continue; }
            const nx = nbr(b, a);
            if (nx < 0) { sDel(k); continue; }
            S_P[k] = a; S_A[k] = b; S_B[k] = nx; S_T[k] = Math.min(0.99, S_T[k] - 1);
          }
        }
        const max = entry.halo ? 56 : 44;
        if (nodes > 24 && SN < max) {
          for (let tries = 0; tries < 6; tries++) {
            const a = ((Math.random() * Math.ceil(N / STEP)) | 0) * STEP;
            if (a >= N || AMB[a] || !ARR[a]) continue;
            if (X[a] < 0 || X[a] >= W || Y[a] < 90 || Y[a] >= H) continue;
            const b = nbr(a, -1);
            if (b < 0) continue;
            S_A[SN] = a; S_B[SN] = b; S_P[SN] = a; S_T[SN] = 0; S_V[SN] = 0.07 + Math.random() * 0.08; S_H[SN] = 8 + ((Math.random() * 16) | 0); SN++;
            break;
          }
        }
      }
      function drawPulses() {
        const sa = shapeA;
        for (let k = 0; k < SN; k++) {
          const a = S_A[k], b = S_B[k], u = S_T[k], pa = S_P[k];
          const hx = X[a] + (X[b] - X[a]) * u, hy = Y[a] + (Y[b] - Y[a]) * u, hz = Z[a] + (Z[b] - Z[a]) * u;
          pushL(X[a], Y[a], Z[a], hx, hy, hz, 0.9 * sa);
          if (pa !== a) pushL(X[pa], Y[pa], Z[pa], X[a], Y[a], Z[a], 0.35 * sa);
          pushX(hx, hy, hz, 0.75 * sa, 1, 22);
          pushX(hx, hy, hz, 1.2 * sa, 0, 5);
        }
      }

      /* ================= neuronová koule: uzly, oblouky, signály ================= */
      const GMAX = 40;
      const G_E = new Int32Array(GMAX), G_D = new Int8Array(GMAX), G_H = new Int32Array(GMAX);
      const G_T = new Float32Array(GMAX), G_V = new Float32Array(GMAX);
      let GN = 0;
      function orbFrame(f, now) {
        const O = orbGraph(), sa = shapeA;
        const R = curR, ccx = ox + sw / 2, ccy = oy + sh / 2;
        const m = PM;
        const ga = RM ? sa : sa * Math.min(1, Math.max(0, (now - changedAt - 250) / 900));
        if (ga < 0.01) return;
        // uzly
        for (let g = 0; g < O.G; g++) {
          const x = O.NP[g * 3], y = O.NP[g * 3 + 1], z = O.NP[g * 3 + 2];
          const wx = ccx + (m[0] * x + m[1] * y + m[2] * z) * R, wy = ccy + (m[3] * x + m[4] * y + m[5] * z) * R, wz = (m[6] * x + m[7] * y + m[8] * z) * R;
          O.NW[g * 3] = wx; O.NW[g * 3 + 1] = wy; O.NW[g * 3 + 2] = wz;
          const front = (wz / R + 1) / 2;
          O.NF[g] = front;
          const pulse = 0.75 + 0.25 * Math.sin(clock * 2.2 + g * 1.7);
          pushX(wx, wy, wz, (0.18 + 0.5 * front) * ga * pulse, 1, 16 + 8 * front);
          pushX(wx, wy, wz, (0.4 + 0.6 * front) * ga, 0, 4);
        }
        // oblouky jako tenké čáry
        const A = O.ARC, AW = O.AW, S = O.SEG;
        for (let k = 0; k < A.length; k += 3) {
          const x = A[k], y = A[k + 1], z = A[k + 2];
          AW[k] = ccx + (m[0] * x + m[1] * y + m[2] * z) * R; AW[k + 1] = ccy + (m[3] * x + m[4] * y + m[5] * z) * R; AW[k + 2] = (m[6] * x + m[7] * y + m[8] * z) * R;
        }
        for (let e = 0; e < O.EN; e++) {
          for (let s = 0; s < S; s++) {
            const o = (e * (S + 1) + s) * 3, z = (AW[o + 2] + AW[o + 5]) / 2;
            pushL(AW[o], AW[o + 1], AW[o + 2], AW[o + 3], AW[o + 4], AW[o + 5], (0.07 + 0.3 * (z / R + 1) / 2) * ga);
          }
        }
        if (RM) return;
        // signály po obloucích
        for (let k = GN - 1; k >= 0; k--) {
          G_T[k] += G_V[k] * f;
          if (G_T[k] >= 1) {
            const e = G_E[k], at = O.E[e * 2 + (G_D[k] ? 0 : 1)];
            if (--G_H[k] <= 0) { GN--; G_E[k] = G_E[GN]; G_D[k] = G_D[GN]; G_H[k] = G_H[GN]; G_T[k] = G_T[GN]; G_V[k] = G_V[GN]; continue; }
            const L = O.ADJ[at];
            let ne = L[(Math.random() * L.length) | 0];
            if (ne === e && L.length > 1) ne = L[(L.indexOf(e) + 1) % L.length];
            G_E[k] = ne; G_D[k] = O.E[ne * 2] === at ? 0 : 1; G_T[k] -= 1;
          }
        }
        if (GN < (intro === 0 ? 14 : 28) && Math.random() < 0.3) {
          G_E[GN] = (Math.random() * O.EN) | 0; G_D[GN] = Math.random() < 0.5 ? 0 : 1; G_T[GN] = 0; G_V[GN] = 0.035 + Math.random() * 0.04; G_H[GN] = 4 + ((Math.random() * 8) | 0); GN++;
        }
        for (let k = 0; k < GN; k++) {
          const e = G_E[k], u = G_D[k] ? 1 - G_T[k] : G_T[k], q = Math.min(S - 0.001, u * S), s = q | 0, w = q - s;
          const o = (e * (S + 1) + s) * 3;
          const hx = AW[o] + (AW[o + 3] - AW[o]) * w, hy = AW[o + 1] + (AW[o + 4] - AW[o + 1]) * w, hz = AW[o + 2] + (AW[o + 5] - AW[o + 2]) * w;
          const fr2 = 0.45 + 0.55 * (hz / R + 1) / 2;
          pushL(AW[o], AW[o + 1], AW[o + 2], hx, hy, hz, 0.8 * ga * fr2);
          pushX(hx, hy, hz, 0.8 * ga * fr2, 1, 24);
          pushX(hx, hy, hz, 1.3 * ga * fr2, 0, 5);
        }
      }

      // vlny po kliknutí a světlo gravitace
      function fxFrame(now) {
        for (let k = 0; k < SHMAX; k++) {
          if (SR1[k] < 0) continue;
          const u = (now - SHT[k]) / SHD[k], a = (1 - u) * (1 - u) * Math.min(1, SHS[k] / 14), r = SR1[k];
          const n = Math.max(24, Math.min(140, Math.round(r * 0.45)));
          for (let q = 0; q < n; q++) { const an = (q / n) * 6.283; pushX(SHX[k] + Math.cos(an) * r, SHY[k] + Math.sin(an) * r, 0, 0.55 * a, 1, 5); }
          pushX(SHX[k], SHY[k], 0, 0.5 * a, 1, 90 * (1 - u) + 10);
        }
        if (gS > 0.01) {
          const p = ctx.pointer;
          const cb = 1 + 2.2 * charge * charge, cb2 = 0.75 + 0.25 * Math.sin(now * (0.012 + 0.03 * charge));
          pushX(p.x, p.y, 60, 0.35 * gS * cb2 * cb, 1, 40 + gR * 0.22 + 60 * charge);
          pushX(p.x, p.y, 60, 0.9 * gS * (1 + charge), 0, 7 + 9 * charge);
        }
      }

      /* ================= kreslení ================= */
      function tiltFrame() {
        const k = tiltK;
        rotM(RM ? 0 : pX * 0.16 * k, RM ? 0 : -pY * 0.11 * k, TR);
        // WebGL chce matici po sloupcích
        TRc[0] = TR[0]; TRc[1] = TR[3]; TRc[2] = TR[6]; TRc[3] = TR[1]; TRc[4] = TR[4]; TRc[5] = TR[7]; TRc[6] = TR[2]; TRc[7] = TR[5]; TRc[8] = TR[8];
      }
      function drawGL() {
        const c = gl;
        c.viewport(0, 0, cv.width, cv.height);
        c.clear(c.COLOR_BUFFER_BIT);
        if (lnN) {
          c.useProgram(PL);
          c.uniform2f(UL.u_res, W, H); c.uniform3f(UL.u_piv, PIV[0], PIV[1], 0); c.uniformMatrix3fv(UL.u_rot, false, TRc); c.uniform1f(UL.u_D, D);
          c.uniform3f(UL.u_col, 0.286, 0.918, 0.949);
          c.bindBuffer(c.ARRAY_BUFFER, BL); c.bufferSubData(c.ARRAY_BUFFER, 0, LN);
          c.enableVertexAttribArray(0); c.vertexAttribPointer(0, 4, c.FLOAT, false, 16, 0);
          c.disableVertexAttribArray(1);
          c.drawArrays(c.LINES, 0, lnN * 2);
        }
        c.useProgram(PP);
        c.uniform2f(UP.u_res, W, H); c.uniform3f(UP.u_piv, PIV[0], PIV[1], 0); c.uniformMatrix3fv(UP.u_rot, false, TRc); c.uniform1f(UP.u_D, D);
        c.uniform1f(UP.u_px, DPR);
        c.bindBuffer(c.ARRAY_BUFFER, BD); c.bufferSubData(c.ARRAY_BUFFER, 0, N * 4 < DYN.length ? DYN.subarray(0, N * 4) : DYN);
        c.enableVertexAttribArray(0); c.vertexAttribPointer(0, 4, c.FLOAT, false, 16, 0);
        c.bindBuffer(c.ARRAY_BUFFER, BS);
        c.enableVertexAttribArray(1); c.vertexAttribPointer(1, 1, c.FLOAT, false, 4, 0);
        // jemná záře kolem tvarů: část teček ještě jednou, velká a skoro průhledná
        if (qual > 0.5) {
          c.uniform1f(UP.u_gs, 4.2); c.uniform1f(UP.u_ga, 0.032);
          c.drawArrays(c.POINTS, 0, Math.round(N / 4));
        }
        c.uniform1f(UP.u_gs, 1); c.uniform1f(UP.u_ga, 1);
        c.drawArrays(c.POINTS, 0, N);
        if (exN) {
          c.bindBuffer(c.ARRAY_BUFFER, BX); c.bufferSubData(c.ARRAY_BUFFER, 0, EX);
          c.vertexAttribPointer(0, 4, c.FLOAT, false, 20, 0);
          c.vertexAttribPointer(1, 1, c.FLOAT, false, 20, 16);
          c.drawArrays(c.POINTS, 0, exN);
        }
      }
      // náhradní kreslení bez WebGL: stejná perspektiva, jednodušší tečky
      let QX = new Float32Array(1), QY = new Float32Array(1), QS = new Float32Array(1);
      let qx = 0, qy = 0, qs = 1;
      function proj(x, y, z) {
        const dx = x - PIV[0], dy = y - PIV[1];
        const rx = TR[0] * dx + TR[1] * dy + TR[2] * z, ry = TR[3] * dx + TR[4] * dy + TR[5] * z, rz = TR[6] * dx + TR[7] * dy + TR[8] * z;
        qs = D / Math.max(D * 0.3, D - rz); qx = PIV[0] + rx * qs; qy = PIV[1] + ry * qs;
      }
      function draw2D() {
        const g = g2;
        g.setTransform(DPR, 0, 0, DPR, 0, 0);
        g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
        g.clearRect(0, 0, W, H);
        if (QX.length !== N) { QX = new Float32Array(N); QY = new Float32Array(N); QS = new Float32Array(N); }
        for (let i = 0; i < N; i++) { proj(X[i], Y[i], Z[i]); QX[i] = qx; QY[i] = qy; QS[i] = qs; }
        if (lnN) {
          const pth = new Path2D();
          for (let k = 0; k < lnN; k++) {
            const o = k * 8;
            if (LN[o + 3] < 0.05) continue;
            proj(LN[o], LN[o + 1], LN[o + 2]); pth.moveTo(qx, qy);
            proj(LN[o + 4], LN[o + 5], LN[o + 6]); pth.lineTo(qx, qy);
          }
          g.lineWidth = 0.7; g.strokeStyle = 'rgba(73,234,242,.22)'; g.stroke(pth);
        }
        const pass = (style, sz, test) => {
          g.fillStyle = style;
          for (let i = 0; i < N; i++) {
            if (!test(i)) continue;
            const a = DYN[i * 4 + 3] % 10;
            if (a < 0.03) continue;
            const s = sz * QS[i], x = QX[i], y = QY[i];
            if (x < -10 || y < -10 || x > W + 10 || y > H + 10) continue;
            g.fillRect(x - s / 2, y - s / 2, s, s);
          }
        };
        pass('rgba(226,232,240,.3)', 1.3, i => AMB[i] && !AMM[i]);
        g.globalAlpha = shapeA;
        pass('rgba(238,241,245,.8)', 1.7, i => !AMB[i] && !(SC[i] & 1));
        g.globalAlpha = 1;
        g.globalCompositeOperation = 'lighter';
        pass('rgba(73,234,242,.45)', 1.4, i => AMB[i] && AMM[i]);
        g.globalAlpha = shapeA;
        pass('rgba(73,234,242,.9)', 1.9, i => !AMB[i] && (SC[i] & 1));
        g.globalAlpha = 1;
        for (let k = 0; k < exN; k++) {
          const o = k * 5, w = EX[o + 3], mint = w > 5, a = Math.min(1, mint ? w - 10 : w);
          if (a < 0.03) continue;
          proj(EX[o], EX[o + 1], EX[o + 2]);
          const r = Math.max(1, (EX[o + 4] * qs) / (mint ? 4.5 : 2.5));
          g.fillStyle = mint ? `rgba(73,234,242,${(a * 0.4).toFixed(3)})` : `rgba(255,255,255,${a.toFixed(3)})`;
          g.beginPath(); g.arc(qx, qy, r, 0, 6.283); g.fill();
        }
        g.globalCompositeOperation = 'source-over';
      }

      /* ================= písmo: slovo se skládá až v Sora 800 ================= */
      let tries = 0;
      const FTXT = 'NiceOneFlow niceoneflow@FAKTURINVOICE0123456789 Kč,';
      function waitFont() {
        if (dead || fontOK) return;
        const fs = document.fonts;
        if (!fs || !fs.load) { fontDone = true; return; }
        fs.load('800 100px Sora', FTXT).then(list => {
          if (dead) return;
          if (list && list.length) { fontOK = true; fontDone = true; dirty = true; }
          else if (++tries < 45) ctx.timeout(waitFont, 110);
          else fontDone = true;
        }, () => {
          if (dead) return;
          if (++tries < 45) ctx.timeout(waitFont, 160); else fontDone = true;
        });
      }

      sizeWord();
      waitFont();

      const frame = time => {
        if (dead) return;
        if (soft2D) { if (time - lastFT < 30) return; lastFT = time; }
        if (!introChecked) {
          introChecked = true;
          prevSY = scrollY; tStart = time;
          if (!RM) {
            const hr = T[0].el.getBoundingClientRect();
            if (hr.bottom > 84 && hr.top < innerHeight) {
              const cx = hr.left + hr.width / 2, cy = hr.top + hr.height / 2;
              for (let i = 0; i < N; i++) { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * 30; X[i] = cx + Math.cos(a) * d; Y[i] = cy + Math.sin(a) * d; Z[i] = (rnd() - 0.5) * 60; VX[i] = VY[i] = VZ[i] = 0; }
              intro = 0;
            } else {
              intro = 2;
              if (nEl) nEl.textContent = fmt(N);
            }
          }
        }
        if (!lastT) lastT = time;
        const sy = scrollY, sd = sy - prevSY;
        prevSY = sy;
        act = pick();
        const hero = T[0];
        if (hero.r) {
          const k = Math.round(hero.r.width) + 'x' + Math.round(hero.r.height) + (fontOK ? 'f' : '');
          if (k !== wordWH) { wordWH = k; placeCount(hero.r.width, hero.r.height); }
        }
        // úvod: koule se nabíjí (roste a zrychluje), počítadlo běží, pak koule vybuchne do slova
        let pr = 1;
        if (intro === 0) {
          pr = Math.min(1, (time - tStart) / 1500);
          const v = Math.round(N * (1 - Math.pow(1 - pr, 3)));
          if (v !== shown && nEl) { shown = v; nEl.textContent = fmt(v); }
          if ((pr >= 1 && (fontDone || time - tStart > 1900)) || (act && act.shape !== 'word') || (!act && time - tStart > 400)) {
            intro = 2;
            if (nEl) nEl.textContent = fmt(N);
          }
        }
        if (act && act.shape === 'halo' && !act.cap) {
          const fig = act.el.closest('figure'), fc = fig && fig.querySelector('figcaption');
          if (fc) {
            const q = fc.getBoundingClientRect(), m = act.r;
            act.cap = [q.left - m.left - 12, q.top - m.top - 8, q.right - m.left + 12, q.bottom - m.top + 8];
          }
        }
        let name = 'none';
        if (act) {
          if (act.shape !== 'word') name = act.shape;
          else if (intro === 0) name = 'orb';
          else if (!fontDone && time - tStart < 1900) name = RM ? 'none' : 'orb';
          else name = 'word';
        }
        const prevName = curName;
        setShape(act, name);
        let nox = ox, noy = oy;
        if (act) { nox = act.r.left; noy = anchorY(act); sw = act.r.width; sh = act.r.height; }
        const moved = Math.abs(nox - ox) > 0.25 || Math.abs(noy - oy) > 0.25;
        ox = nox; oy = noy;
        if (entry && entry.unit) curR = orbR(sw, sh) * (intro === 0 ? 0.3 + 0.7 * (1 - Math.pow(1 - pr, 2)) : 1);
        const actHid = entry ? Math.min(1, Math.max(0, (92 - (oy + entry.minY)) / Math.max(1, entry.maxY - entry.minY))) : 0;
        const ah = Math.min(1, actHid / 0.35), aT = 1 - ah * ah * (3 - 2 * ah);
        // výbuch koule do slova: tečky se rozletí i do hloubky
        if (prevName === 'orb' && curName === 'word' && !RM) {
          const cx = ox + sw / 2, cy = oy + sh / 2;
          for (let i = 0; i < N; i++) {
            const dx = X[i] - cx, dy = Y[i] - cy, d = Math.sqrt(dx * dx + dy * dy) || 1, s = 5 + fr() * 15;
            VX[i] += (dx / d) * s; VY[i] += (dy / d) * s * 0.7; VZ[i] += (fr() - 0.25) * 30;
          }
        }
        // hold myši: po 250 ms začne gravitace
        if (dOn && !hold && time - dT >= 250 && !RM) { hold = true; gS = 0; root.classList.add('pc-grab'); }
        if (RM && !dirty && !moved && sd === 0) { lastT = time; return; }
        const dt = Math.min(64, time - lastT);
        lastT = time;
        shapeA = RM ? aT : shapeA + (aT - shapeA) * Math.min(1, 0.14 * Math.min(2.5, dt / 16.7));
        const cop = act === T[0] ? Math.round(shapeA * 20) / 20 : 0;
        if (cop !== cOp) { cOp = cop; wordSlot.style.opacity = cop; }
        // naklonění scény myší (u rámečku kolem ukázky a u cesty jen trochu, ať sedí s textem)
        const p = ctx.pointer, f = Math.min(2.5, dt / 16.7);
        pX += ((pIn && !RM ? p.nx : 0) - pX) * Math.min(1, 0.05 * f);
        pY += ((pIn && !RM ? p.ny : 0) - pY) * Math.min(1, 0.05 * f);
        const tk = curName === 'halo' ? 0.15 : curName === 'flow' ? 0 : curName === 'word' ? 0.6 : 1;
        tiltK += (tk - tiltK) * Math.min(1, 0.06 * f);
        const pvx = act ? ox + sw / 2 : W / 2, pvy = act ? oy + sh / 2 : H / 2;
        if (RM || (dirty && PIV[0] === 0)) { PIV[0] = pvx; PIV[1] = pvy; }
        else { PIV[0] += (pvx - PIV[0]) * Math.min(1, 0.12 * f); PIV[1] += (pvy - PIV[1]) * Math.min(1, 0.12 * f); }
        tiltFrame();
        const w0 = performance.now();
        update(dt, RM ? 0 : sd, time);
        if (hold && charge >= 1) blast();
        lnN = 0; exN = 0;
        grid();
        if (entry && !entry.unit) {
          if (shapeA > 0.01) links();
          pulses(f);
          drawPulses();
        }
        if (entry && entry.unit && shapeA > 0.01) orbFrame(f, time);
        fxFrame(time);
        if (MODE === 'gl' && gl) {
          const st = glReady();
          if (st === 'ok') drawGL();
          else if (st === 'fail') { to2D(); size(true); }
        } else if (g2) draw2D();
        budget(performance.now() - w0, dt);
        dirty = false;
      };
      probeGPU(soft => {
        if (dead || started) return;
        started = true;
        startCanvas(soft);
        size(true);
        if (nEl) nEl.textContent = fmt(RM ? N : 0);
        ctx.raf(frame);
      });

      return () => {
        dead = true; cache.clear(); SN = 0; GN = 0;
        root.classList.remove('pc-grab');
        freeGL();
      };
    }
  });
})();
