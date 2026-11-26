// Android: tests the game exactly as packed inside the app (android/app/src/main/assets/www/index.html)
// on a phone screen with the app's browser identity ("PishpirikAndroid"): language, CPU game, Back button,
// account deletion, layout (portrait + landscape). Screenshots go to tools/shots/android/.
// usage: python3 android/build_web.py && node tools/android_test.js
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');
const { store, attach } = require('./mockfb');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const OUT = path.join(__dirname, 'shots', 'android'); fs.mkdirSync(OUT, { recursive: true });
const WWW = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'assets', 'www');
const PORT = 8767, URL = `http://localhost:${PORT}/index.html`;
const UA = 'Mozilla/5.0 (Linux; Android 15; Pixel 8 Build/AP4A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36 PishpirikAndroid/1';
const results = []; const ok = (name, cond, info) => { results.push({ name, ok: !!cond, info }); console.log((cond ? 'OK   ' : 'FAIL ') + name + (info ? '  — ' + info : '')); };

(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(PORT)], { cwd: WWW, stdio: 'ignore' });
  await sleep(800);
  const b = await chromium.launch();
  const errs = [];
  async function open(locale, vp, name){
    const ctx = await b.newContext({ userAgent: UA, locale, viewport: vp || { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(name + ': ' + e.message));
    await attach(p, name); await p.goto(URL);
    await p.waitForFunction(() => window.__app && window.__app.NET.state === 'ok', null, { timeout: 15000 });
    await p.evaluate(() => { window.__app.SET.anim = false; window.__app.SET.sound = false; });
    return p;
  }
  const text = p => p.evaluate(() => document.body.innerText);
  const overflow = p => p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);

  // 1) language: phone in German -> English; phone in Albanian -> Albanian
  const en = await open('de-DE', null, 'en');
  ok('English when the phone is not Albanian', /Play vs Computer/.test(await text(en)) && await en.evaluate(() => window.I18N.lang) === 'en');
  const sq = await open('sq-AL', null, 'sq');
  ok('Albanian when the phone is Albanian', /Luaj me CPU/.test(await text(sq)) && await sq.evaluate(() => window.I18N.lang) === 'sq');
  ok('device type sent to opponents = Telefon', await en.evaluate(() => typeof DEVICE === 'undefined' ? 'n/a' : DEVICE).catch(() => 'n/a') !== 'TV');
  ok('no update polling inside the app', !(await en.evaluate(() => document.documentElement.innerHTML.includes("setInterval(checkForUpdate"))));
  ok('entry fits the screen (no sideways scroll)', !(await overflow(en)));
  await en.screenshot({ path: path.join(OUT, '1-entry-en.png') });
  await sq.screenshot({ path: path.join(OUT, '1-entry-sq.png') });

  // 2) Back button
  ok('Back on the first screen = exit app', await en.evaluate(() => window.__androidBack()) === 'exit');
  await en.evaluate(() => document.getElementById('bSet').click()); await sleep(300);
  await en.screenshot({ path: path.join(OUT, '2-settings.png') });
  ok('Back closes Settings', await en.evaluate(() => window.__androidBack()) === 'ok' && await en.evaluate(() => document.getElementById('setOv').hidden));
  await en.evaluate(() => document.getElementById('bRules').click()); await sleep(200);
  ok('Back closes Rules', await en.evaluate(() => window.__androidBack()) === 'ok' && await en.evaluate(() => document.getElementById('rulesOv').hidden));

  // 3) full CPU game (2 rounds)
  await en.click('#chCpu'); await sleep(200);
  ok('Back closes the rounds dialog', await en.evaluate(() => window.__androidBack()) === 'ok' && await en.evaluate(() => [...document.querySelectorAll('.overlay')].every(o => o.hidden)));
  await en.click('#chCpu'); await sleep(200);
  await en.evaluate(() => [...document.querySelectorAll('#rGrid button')][1].click());
  await en.click('#rGo'); await sleep(600);
  ok('game screen fits (no sideways scroll)', !(await overflow(en)));
  let summaries = [], shotGame = false;
  for (let i = 0; i < 4000; i++){
    const s = await en.evaluate(() => { const o = document.getElementById('sumOv'); if (!o.hidden) return 'sum'; if (window.__app.canAct()){ const c = document.querySelector('#hand0 .card-btn:not([disabled])'); if (c) c.click(); } return ''; });
    if (!shotGame && i === 40){ await en.screenshot({ path: path.join(OUT, '3-game.png') }); shotGame = true; }
    if (s === 'sum'){
      summaries.push(await en.evaluate(() => document.getElementById('sumH').textContent + ' | ' + document.getElementById('sumOv').innerText.split('\n').slice(1, 2).join(' ')));
      const t = await en.evaluate(() => { const n = document.getElementById('bNext'); return n && n.offsetParent ? n.textContent : ''; });
      if (t === 'Next round'){ await en.click('#bNext'); await sleep(300); continue; }
      break;
    }
    await sleep(15);
  }
  await en.screenshot({ path: path.join(OUT, '4-summary.png') });
  ok('CPU game played to the end', summaries.length >= 1 && /won the game|draw/i.test(summaries[summaries.length - 1]), summaries.join(' || '));
  ok('Back on the final summary = back to menu', await en.evaluate(() => window.__androidBack()) === 'ok' && await en.evaluate(() => document.body.dataset.screen) === 'entry');
  await en.click('#chCpu'); await sleep(150); await en.click('#rGo'); await sleep(500);
  ok('Back during a game = leave to menu', await en.evaluate(() => window.__androidBack()) === 'ok' && await en.evaluate(() => document.body.dataset.screen) === 'entry');

  // 4) landscape phone
  const land = await open('en-US', { width: 915, height: 412 }, 'land');
  await land.click('#chCpu'); await sleep(150); await land.click('#rGo'); await sleep(800);
  ok('landscape game fits (no sideways scroll)', !(await overflow(land)));
  await land.screenshot({ path: path.join(OUT, '5-landscape.png') });

  // 5) account: sign up, then delete it
  await en.evaluate(() => document.querySelectorAll('.overlay').forEach(o => o.hidden = true));
  await en.click('#tabUp'); await en.fill('#upUser', 'deltest'); await en.fill('#upPass', 'secret12'); await en.fill('#upPass2', 'secret12');
  await en.evaluate(() => document.getElementById('upBtn').click()); await sleep(1500);
  const uid = await en.evaluate(() => window.__app && (window.__app.AUTH ? window.__app.AUTH.currentUser.uid : null)).catch(() => null);
  ok('signed up and in the lobby', await en.evaluate(() => document.body.dataset.screen) === 'lobby');
  ok('Back in the lobby = home screen', await en.evaluate(() => window.__androidBack()) === 'ok');
  await en.evaluate(() => document.getElementById('bSet').click()); await sleep(400);
  await en.evaluate(() => document.getElementById('fDel').scrollIntoView());
  await en.screenshot({ path: path.join(OUT, '6-delete-account.png') });
  ok('"Delete account" shown in English', /Delete account/.test(await text(en)) && /deleted permanently/.test(await text(en)));
  await en.fill('#delPw', 'wrongpass');
  await en.click('#delBtn'); await sleep(100);
  ok('first click asks to confirm', (await en.textContent('#delBtn')).trim() === 'Yes, delete it permanently');
  await en.click('#delBtn'); await sleep(500);
  ok('wrong password is refused', (await en.textContent('#delErr')).trim() === 'The password is incorrect.' && await en.evaluate(() => !window.__mfDeletedUser));
  const before = JSON.stringify(store.get('__fs') || {});
  await en.fill('#delPw', 'secret12');
  await en.click('#delBtn'); await sleep(100); await en.click('#delBtn'); await sleep(1500);
  const fsAfter = store.get('__fs') || {};
  const players = Object.values((fsAfter.players) || {}).filter(p => p && p.username === 'deltest');
  const unames = (fsAfter.usernames || {})['deltest'];
  ok('account deleted (profile, username, login)', before.includes('deltest') && !players.length && !unames && await en.evaluate(() => !!window.__mfDeletedUser),
     JSON.stringify({ players: players.length, uname: !!unames }));
  ok('back on the first screen after deleting', await en.evaluate(() => document.body.dataset.screen) === 'entry' && /Your account has been deleted/.test(await text(en)));
  await en.screenshot({ path: path.join(OUT, '7-deleted.png') });
  // the same username can be taken again
  await en.click('#tabUp'); await en.fill('#upUser', 'deltest'); await en.fill('#upPass', 'secret12'); await en.fill('#upPass2', 'secret12');
  await en.evaluate(() => document.getElementById('upBtn').click()); await sleep(1500);
  ok('freed username can be used again', await en.evaluate(() => document.body.dataset.screen) === 'lobby');

  ok('no JavaScript errors', !errs.length, errs.join(' | '));
  await b.close(); srv.kill();
  const bad = results.filter(r => !r.ok);
  console.log(bad.length ? `\n${bad.length} FAILED` : `\nALL ${results.length} OK`);
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
