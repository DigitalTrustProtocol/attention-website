import { chromium } from 'playwright'; import { createHash } from 'node:crypto'; import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import path from 'node:path'
import { finalizeEvent, getPublicKey, nip19 } from 'nostr-tools'; import * as relay from './relay.mjs'; import * as x from './server.mjs'; import { people, person, posts, trust, ratings, inBio } from './world.mjs'
// The development build of the extension, beside this repository. EXT=folder for another one.
const ext = path.resolve(process.env.EXT ?? '../../AttentionX/dist')
export const sha = (s) => createHash('sha256').update(s).digest('hex'), wait = (ms) => new Promise((r) => setTimeout(r, ms))
export const sk = Object.fromEntries(people.map((p) => [p.key, createHash('sha256').update(`attention website ${p.key}`).digest()])), pk = Object.fromEntries(Object.entries(sk).map(([k, v]) => [k, getPublicKey(v)]))
const now = Math.floor(Date.now() / 1000); let day = 0
export const say = (who, kind, tags, content = '', at = now - 86400 * (3 + (day++ % 20)) ) => { const e = finalizeEvent({ kind, created_at: at, content, tags }, sk[who]); relay.put(e); return e }
export const trustX = (who, about, v, why, at) => { const i = `user:id:${person[about].id}`; return say(who, 37910, [['d', sha(`${i}:x.com:rate:information`)], ['i', i], ['s', 'x.com'], ['v', String(v)], ...(v === 1 ? [['delegate', '1']] : []), ['c', 'rate:information']], why, at) }
export const trustKey = (who, about, v, why, at) => say(who, 37909, [['d', sha(`p:${pk[about]}:rate:information`)], ['p', pk[about]], ['v', String(v)], ...(v === 1 ? [['delegate', '1']] : []), ['c', 'rate:information']], why, at)
export const bind = (who, about, to = about) => { const i = `user:id:${person[about].id}`; return say(who, 37911, [['d', sha(`${i}:x.com`)], ['i', i], ['s', 'x.com'], ['v', '1'], ['p', pk[to]]]) }
export const rate = (who, n, score, label, note) => { const p = posts[n - 1], i = `post:id:${p.id}`; return say(who, 37914, [['d', sha(`${i}:x.com:`)], ['i', i], ['s', 'x.com'], ['score', String(score)], ['l', label], ['k', 'post:id']], note) }
export const signs = ['mira', 'jonas', 'aiko', 'priya', 'tomas', 'lena', 'omar', 'greta']
export function fill() {
  for (const w of signs) { say(w, 0, [], JSON.stringify({ name: person[w].name, about: person[w].bio })); bind(w, w) }
  bind('jonas', 'tomas'); bind('jonas', 'greta')
  for (const [w, a, v, why] of trust) (signs.includes(a) ? trustKey : trustX)(w, a, v, why)
  for (const r of ratings) rate(...r)
}
for (const k of inBio) x.npubOf[person[k].handle] = nip19.npubEncode(pk[k])
export async function open({ dark = Boolean(process.env.DARK), trusts = ['mira', 'jonas', 'aiko'], port = 20000 + Math.floor(Math.random() * 20000), account = true, filled = true, size = [1120, 900], recovery = false } = {}) {
  const stops = [relay.start(port, port + 1), x.start(port + 2)]; if (filled) fill()
  const args = [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`, '--ignore-certificate-errors', `--host-resolver-rules=MAP x.com 127.0.0.1:${port + 2}, MAP *.x.com 127.0.0.1:${port + 2}, MAP *.twimg.com 127.0.0.1:${port + 2}, MAP relay.trust.dance 127.0.0.1:${port}, MAP * ~NOTFOUND`]
  const context = await chromium.launchPersistentContext(mkdtempSync(path.join(tmpdir(), 'attn-')), { channel: 'chromium', headless: true, ignoreHTTPSErrors: true, deviceScaleFactor: 2, viewport: { width: size[0], height: size[1] }, colorScheme: dark ? 'dark' : 'light', locale: 'en-US', args })
  const worker = context.serviceWorkers()[0] ?? (await context.waitForEvent('serviceworker')), id = new URL(worker.url()).host
  context.setDefaultTimeout(5000); await context.addCookies([{ name: 'twid', value: `u%3D${person.robin.id}`, domain: '.x.com', path: '/', secure: true }, { name: 'theme', value: dark ? 'dark' : 'light', domain: '.x.com', path: '/', secure: true }])
  const panel = context.pages()[0]; await panel.setViewportSize({ width: 400, height: 800 }); await panel.goto(`chrome-extension://${id}/index.html`)
  const raw = (m) => panel.evaluate((q) => chrome.runtime.sendMessage(q), m), ask = async (type, extra = {}) => { const r = await raw({ type, version: 1, ...extra }); if (!r?.ok) throw new Error(`${type}: ${r?.error}`); return r.data }
  await wait(700); const c = { id, context, panel, raw, ask, stop: async () => { await context.close(); stops.forEach((s) => s()) } }
  if (account) { const made = await raw({ method: 'onboarding_easyCreate', params: {} }); if (made?.error) throw new Error(made.error); await ask('SET_APP_MODE', { mode: 'live' }) }
  const page = c.page = await context.newPage(); page.on('pageerror', (e) => console.log('page error', e.message))
  await page.setViewportSize({ width: size[0], height: size[1] }); await page.goto('https://x.com/home', { waitUntil: 'domcontentloaded' }); await page.waitForSelector('article')
  if (account) { await wait(1200); for (const t of trusts) for (let i = 0; ; i++) try { await ask('PUBLISH_TRUST_STATEMENT', { subject: { type: 'p', value: pk[t] }, value: '1', delegate: true }); break } catch (e) { if (i > 8) throw e; await wait(500) } await ask('START_WOT_SYNC'); await wait(4500); await page.reload({ waitUntil: 'domcontentloaded' }); await page.waitForSelector('article [data-attentionx-chip]'); await wait(2500) }
  c.select = async (type, value) => { await ask('SELECT_SUBJECT', { subject: { type, value } }); await wait(900) }
  c.user = (k) => c.select('i', `user:id:${person[k].id}`); c.key = (k) => c.select('p', pk[k]); c.post = (n) => c.select('i', `post:id:${posts[n - 1].id}`)
  c.shot = async (name, what = panel, o = {}) => { await (what.page?.() ?? what).bringToFront(); if (what === panel) await panel.mouse.move(1, 1); await wait(250); await what.screenshot({ path: `out${process.env.DARK ? '-dark' : ''}/${name}.png`, ...o }) }
  return c
}
