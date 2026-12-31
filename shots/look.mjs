// node look.mjs <url path> <name> [width] [height] [dark] [full]
import { chromium } from 'playwright'; import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import path from 'node:path'
const root = '../_site', types = { html: 'text/html', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', webp: 'image/webp', woff2: 'font/woff2', png: 'image/png', xml: 'text/xml' }
const s = createServer(async (q, r) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; try { const b = await readFile(path.join(root, f)); r.writeHead(200, { 'content-type': types[f.split('.').at(-1)] ?? 'text/plain' }); r.end(b) } catch { r.writeHead(404, { 'content-type': 'text/html' }); r.end(await readFile(path.join(root, '404.html')).catch(() => '404')) } }).listen(0); await new Promise((ok) => s.on('listening', ok))
const b = await chromium.launch(), jobs = process.argv.slice(2).map((j) => j.split(','))
await Promise.all(jobs.map(async ([url, name, w = '1280', h = '860', ...o]) => {
  const p = await b.newPage({ viewport: { width: +w, height: +h }, colorScheme: o.includes('dark') ? 'dark' : 'light', reducedMotion: o.includes('calm') ? 'reduce' : 'no-preference' }); p.on('pageerror', (e) => console.log(url, e.message)); p.on('console', (m) => m.type() === 'error' && console.log(url, m.text()))
  await p.goto(`http://localhost:${s.address().port}${url}`); await p.waitForTimeout(o.includes('fast') ? 600 : 2800)
  const over = await p.evaluate(() => { const w = document.documentElement.clientWidth; return document.documentElement.scrollWidth > w ? [...document.querySelectorAll('main *')].filter((e) => e.getBoundingClientRect().right > w + 1).slice(0, 4).map((e) => e.className || e.tagName) : 0 }); if (over) console.log(name, 'too wide:', over)
  if (o.includes('full')) { await p.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))) }) }
  await p.screenshot({ path: `look/${name}.png`, fullPage: o.includes('full') }) }))
await b.close(); s.close()
