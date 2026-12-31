// The five pictures for the Chrome Web Store, 1280 x 800. The store shows them at half that size, so everything is drawn large.
// node store.mjs [folder]   ONLY=3 for one of them. They go to the extension's repository. Invented people only: a made-up trust in a real one would look like
// an endorsement, and the rules of the store forbid that.
import sharp from 'sharp'; import { mkdir } from 'node:fs/promises'; import path from 'node:path'
import { open, wait } from './client.mjs'; import { posts, person } from './world.mjs'
const to = path.resolve(process.argv[2] ?? '../../AttentionX/store'), W = 880, H = 550; await mkdir(to, { recursive: true }); await mkdir('out/store', { recursive: true })
const calm = 'header,.side{display:none!important}#react-root{justify-content:flex-start!important;padding-left:36px}::-webkit-scrollbar{display:none}'
const save = (parts, name, w, h) => sharp({ create: { width: w * 2, height: h * 2, channels: 3, background: '#fff' } }).composite(parts).png().toBuffer().then((b) => sharp(b).resize(1280, 800, { fit: 'fill', kernel: 'lanczos3' }).removeAlpha().png({ compressionLevel: 9 }).toFile(path.join(to, name)))
const star = async (x, n) => { const b = await x.locator('article').nth(n - 1).locator('[data-attentionx-star]').first().evaluate((e) => { const r = e.shadowRoot.querySelector('button.star').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 } }); await x.mouse.move(b.x, b.y, { steps: 4 }); return b }
const ready = async (x) => { await x.waitForSelector('article [data-attentionx-chip]'); await x.addStyleTag({ content: calm }); await wait(2600) }
const page = (c) => c.page.bringToFront().then(() => wait(300)).then(() => c.page.screenshot())
const panel = async (c, h, down = 0) => { await c.panel.setViewportSize({ width: 400, height: h }); await c.panel.bringToFront(); await c.panel.mouse.move(200, 300); if (down) await c.panel.mouse.wheel(0, down); await wait(500); await c.panel.mouse.move(1, 1); await wait(500); return c.panel.screenshot() }
/** The page with the side panel beside it, as Chrome shows them. */
const beside = async (c, name, down = 0, w = 960, h = 600) => { await c.page.setViewportSize({ width: w - 401, height: h }); await wait(900); const left = await page(c), right = await panel(c, h, down); await save([{ input: left, left: 0, top: 0 }, { input: right, left: (w - 400) * 2, top: 0 }], name, w, h) }

const only = process.env.ONLY, wanted = (n) => !only || only.includes(n)
const [light, dark] = await Promise.all([['1', '2', '3'].some(wanted) ? open({ size: [W, H] }) : undefined, ['4', '5'].some(wanted) ? wait(1500).then(() => open({ size: [W, H], dark: true })) : undefined])
try {
  if (wanted('1')) { // 1. Why? What the people nearest to you wrote, on the timeline.
    const x = light.page; await x.bringToFront(); await ready(x); await star(x, 1); await wait(1300); await save([{ input: await x.screenshot(), left: 0, top: 0 }], 'screenshot-1-why.png', W, H); await x.mouse.move(3, 3); await wait(500)
  }
  if (wanted('2')) { // 2. A person: the answer, and who gave it.
    const x = light.page; await x.goto('https://x.com/priya_example'); await ready(x); await x.addStyleTag({ content: '#react-root{padding-left:0!important}main,.main{width:100vw!important;box-sizing:border-box}' }); await light.user('priya'); await beside(light, 'screenshot-2-person.png', 215)
  }
  if (wanted('3')) { // 3. How it reached you.
    const g = await light.context.newPage(), i = `user:id:${person.omar.id}`; await g.setViewportSize({ width: W, height: H }); await g.goto(`chrome-extension://${light.id}/src/cockpit/index.html?mode=path&focus=${encodeURIComponent('i:' + i)}&subjectType=i&subjectValue=${encodeURIComponent(i)}`); await wait(2500); await g.getByLabel('Collapse settings').click(); await wait(600); await g.mouse.move(W / 2, H / 2); await g.mouse.wheel(0, 560); await wait(1500); await g.mouse.move(2, H - 2); await wait(300); await save([{ input: await g.screenshot(), left: 0, top: 0 }], 'screenshot-3-path.png', W, H); await g.close()
  }
  if (dark) { // 4. Rate a post yourself.
    const x = dark.page; await x.bringToFront(); await ready(x); await x.evaluate(() => scrollTo(0, 330)); await wait(900); const b = await star(x, 2); await wait(500); await x.mouse.click(b.x, b.y); await wait(900); await x.keyboard.type('I went there. Bring boots.'); await wait(400); await save([{ input: await x.screenshot(), left: 0, top: 0 }], 'screenshot-4-rate.png', W, H); await x.keyboard.press('Escape'); await x.keyboard.press('Escape')
    // 5. Hide what you don't want to see.
    await dark.panel.evaluate(async () => { const k = 'xAugmentationFeatures', v = (await chrome.storage.local.get(k))[k] ?? {}; await chrome.storage.local.set({ [k]: { ...v, trustFilters: { trusted: false, mixed: false, distrusted: true, none: false } } }) }); await dark.context.addCookies([{ name: 'twice', value: '1', domain: '.x.com', path: '/', secure: true }])
    await x.reload(); await ready(x); await x.addStyleTag({ content: '#react-root{padding-left:0!important}main,.main{width:100vw!important;box-sizing:border-box}' }); await dark.panel.bringToFront(); await dark.panel.setViewportSize({ width: 400, height: 600 }); await dark.panel.locator('button[aria-label="Menu"]').click(); await wait(400); await dark.panel.getByText('Display', { exact: true }).first().click(); await wait(700); await dark.panel.getByText('No evidence', { exact: true }).last().scrollIntoViewIfNeeded(); await beside(dark, 'screenshot-5-hide.png')
  }
} catch (e) { console.log('store', e.message.slice(0, 700)) } finally { await light?.stop(); await dark?.stop() } process.exit()
