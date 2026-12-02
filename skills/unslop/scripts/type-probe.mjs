// type-probe.mjs  (KOPP-UNSLOP-2026-12-02)
// Free, read-only. Loads one public URL in headless Chrome and prints the numbers
// the Marketing-site pass cares about: heading sizes, weights, tracking, body size,
// font families, italics in headings, tracked uppercase labels, preloader, sideways scroll.
// Usage: node type-probe.mjs https://example.com [width]   (default width 1440; use 390 for mobile)
// Needs: Node 22+ (global WebSocket) and google-chrome. Set CHROME_BIN to use another binary.
import { spawn } from 'node:child_process';
const url = process.argv[2];
const w = Number(process.argv[3]) || 1440;
if (!url || !/^https?:\/\//.test(url)) { console.error('usage: node type-probe.mjs <http(s) url> [width]'); process.exit(2); }
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(process.env.CHROME_BIN || 'google-chrome',
  ['--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${port}`, `--window-size=${w},900`, 'about:blank'],
  { stdio: 'ignore' });
const done = (code) => { try { chrome.kill(); } catch {} process.exit(code); };
await new Promise((r) => setTimeout(r, 2500));
const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = {};
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending[m.id]) { pending[m.id](m); delete pending[m.id]; } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
await send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 500 });
await send('Page.navigate', { url });
await new Promise((r) => setTimeout(r, 6000));
const js = `(() => {
  const cs = (e) => getComputedStyle(e);
  const h1 = document.querySelector('h1');
  const fams = new Set();
  document.querySelectorAll('h1,h2,h3,p,a,button,li').forEach((e) => fams.add(cs(e).fontFamily.split(',')[0].trim()));
  const body = document.querySelector('main p') || document.querySelector('p');
  const heads = ['h1','h2','h3'].map((t) => { const e = document.querySelector(t); return e ? { tag: t, px: cs(e).fontSize, weight: cs(e).fontWeight, tracking: cs(e).letterSpacing, lineHeight: cs(e).lineHeight, wrap: cs(e).textWrap } : null; });
  const tracked = [...document.querySelectorAll('*')].filter((e) => e.children.length === 0 && e.textContent.trim().length > 2 && cs(e).textTransform === 'uppercase' && parseFloat(cs(e).letterSpacing) > 0.5 && parseFloat(cs(e).fontSize) <= 14).slice(0, 8).map((e) => e.textContent.trim().slice(0, 30));
  return JSON.stringify({
    url: location.href, width: innerWidth, title: document.title,
    h1Text: h1 && h1.textContent.trim().slice(0, 70), heads,
    bodyPx: body && cs(body).fontSize, bodyWeight: body && cs(body).fontWeight,
    families: [...fams].slice(0, 8),
    italicInHeadings: document.querySelectorAll('h1 em,h1 i,h2 em,h2 i').length,
    trackedUppercaseLabels: tracked,
    preloaderLike: !!document.querySelector('[class*=preload],[id*=preload],[class*=loader]'),
    sidewaysScroll: document.documentElement.scrollWidth > innerWidth,
    note: 'First <p> can sit inside a product mock-up; check by eye before judging body size.'
  }, null, 1);
})()`;
const r = await send('Runtime.evaluate', { expression: js, returnByValue: true });
console.log(r.result.result.value);
done(0);
