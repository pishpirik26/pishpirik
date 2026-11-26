// Google Play pictures from the game exactly as inside the Android app:
// phone 1080x1920 (EN + SQ), tablet 1920x1200 (EN), feature graphic 1024x500  ->  android/store/
// usage: python3 android/build_web.py && node tools/android_store.js
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');
const { attach } = require('./mockfb');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'android', 'store'); fs.mkdirSync(OUT, { recursive: true });
const WWW = path.join(ROOT, 'android', 'app', 'src', 'main', 'assets', 'www');
const PORT = 8768, URL = `http://localhost:${PORT}/index.html`;
const UA = 'Mozilla/5.0 (Linux; Android 15; Pixel 8; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36 PishpirikAndroid/1';

(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(PORT)], { cwd: WWW, stdio: 'ignore' }); await sleep(800);
  const b = await chromium.launch();
  async function open(lang, vp, dsf, name, mobile = true){
    const ctx = await b.newContext({ userAgent: UA, locale: lang === 'sq' ? 'sq-AL' : 'en-US', viewport: vp, deviceScaleFactor: dsf, isMobile: mobile, hasTouch: true });
    const p = await ctx.newPage(); await attach(p, name); await p.goto(URL);
    await p.waitForFunction(() => window.__app && window.__app.NET.state === 'ok');
    await p.evaluate(() => { window.__app.SET.sound = false; });
    return p;
  }
  // a game in progress with a nice table: play until the pile has a few cards and both sides captured something
  async function midGame(p, rounds){
    await p.click('#chCpu'); await sleep(250);
    await p.evaluate(r => [...document.querySelectorAll('#rGrid button')][r - 1].click(), rounds);
    await p.click('#rGo'); await sleep(1200);
    await p.evaluate(() => { window.__app.SET.anim = false; });
    for (let i = 0; i < 400; i++){
      const st = await p.evaluate(() => { const S = window.__app.S; const pile = (S.pile || []).length; const deck = (S.deck || []).length;
        const mine = ((S.hands || [])[window.__app.APP.me || 0] || []).length; if (deck <= 36 && deck >= 20 && pile >= 2 && mine === 4 && window.__app.canAct()) return 'stop';
        if (window.__app.canAct()){ const c = document.querySelector('#hand0 .card-btn:not([disabled])'); if (c) c.click(); } return ''; });
      if (st === 'stop') break; await sleep(40);
    }
    await p.evaluate(() => { window.__app.SET.anim = true; }); await sleep(900);
  }
  async function shots(lang){
    const W = { width: 360, height: 640 }, D = 3, f = n => path.join(OUT, `phone-${lang}-${n}.png`);
    const p = await open(lang, W, D, 'ph-' + lang);
    await sleep(600); await p.screenshot({ path: f(1) });                                   // entry
    await midGame(p, 3); await p.screenshot({ path: f(2) });                                // table
    // to the end of the round -> summary
    await p.evaluate(() => { window.__app.SET.anim = false; });
    for (let i = 0; i < 3000; i++){
      const s = await p.evaluate(() => { if (!document.getElementById('sumOv').hidden) return 'sum'; if (window.__app.canAct()){ const c = document.querySelector('#hand0 .card-btn:not([disabled])'); if (c) c.click(); } return ''; });
      if (s) break; await sleep(15);
    }
    await sleep(500); await p.screenshot({ path: f(3) });                                   // round summary
    await p.evaluate(() => { document.querySelectorAll('.overlay').forEach(o => o.hidden = true); document.getElementById('bBack').click(); }); await sleep(300);
    await p.evaluate(() => document.getElementById('bSet').click()); await sleep(400);
    await p.evaluate(() => { const g = document.querySelector('#setOv .tile, #setOv [class*=design], #setOv .grid'); const h = [...document.querySelectorAll('#setOv h3, #setOv h2, #setOv b, #setOv .sec-title, #setOv div')].find(e => /^(Cards|Kartat)$/.test(e.textContent.trim())); (h || g).scrollIntoView({ block: 'start' }); });
    await sleep(400); await p.screenshot({ path: f(4) });                                   // 10 card designs
    await p.evaluate(() => document.querySelectorAll('.overlay').forEach(o => o.hidden = true)); await sleep(200);
    await p.evaluate(() => document.getElementById('chRnd').click()); await sleep(2500);
    await p.screenshot({ path: f(5) });                                                     // looking for an opponent (cross-play)
    await p.evaluate(() => { const c = document.getElementById('mmCancel'); if (c) c.click(); });
    await p.context().close();
  }
  await shots('en'); await shots('sq');

  // tablet (landscape) — EN
  const t = await open('en', { width: 1280, height: 800 }, 1.5, 'tab', false);
  await sleep(500); await t.screenshot({ path: path.join(OUT, 'tablet-en-1.png') });
  await midGame(t, 5); await t.screenshot({ path: path.join(OUT, 'tablet-en-2.png') });
  await t.context().close();

  // feature graphic 1024x500
  const icon = fs.readFileSync(path.join(ROOT, 'tv', 'store', 'icon-400-flat.png')).toString('base64');
  const fg = await (await b.newContext({ viewport: { width: 1024, height: 500 }, deviceScaleFactor: 1 })).newPage();
  await fg.setContent(`<!doctype html><html><head><style>
    html,body{margin:0;width:1024px;height:500px;overflow:hidden}
    body{background:radial-gradient(ellipse at 30% 45%,#2a6249 0%,#1d4a37 45%,#102b1d 100%);font-family:Georgia,'Times New Roman',serif;color:#f6efe0;display:flex;align-items:center}
    .ic{width:340px;height:340px;margin-left:70px;border-radius:64px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.45)}
    .ic img{width:100%;height:100%;display:block}
    .t{margin-left:56px}
    h1{font-size:96px;margin:0;color:#e7b54a;letter-spacing:1px;text-shadow:0 4px 14px rgba(0,0,0,.4)}
    p{font:500 30px/1.35 system-ui,'Segoe UI',Roboto,sans-serif;margin:14px 0 0;color:#f6efe0;opacity:.92}
    .pl{margin-top:22px;font:600 22px system-ui,sans-serif;color:#cfe3d6;letter-spacing:.5px}
  </style></head><body><div class="ic"><img src="data:image/png;base64,${icon}"></div>
  <div class="t"><h1>Pishpirik</h1><p>The classic Albanian card game</p><div class="pl">Phone · PC · TV — play together</div></div></body></html>`);
  await sleep(300); await fg.screenshot({ path: path.join(OUT, 'feature-graphic-1024x500.png') });
  // Play Store icon 512x512 (full square, no transparency; Google rounds the corners itself)
  fs.copyFileSync(path.join(ROOT, 'icon-512.png'), path.join(OUT, 'play-icon-512.png'));
  await b.close(); srv.kill();
  console.log(fs.readdirSync(OUT).sort().join('\n'));
})().catch(e => { console.error(e); process.exit(1); });
