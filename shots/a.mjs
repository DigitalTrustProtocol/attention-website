import { open, wait, trustX, trustKey, say, sk } from './client.mjs'; import { posts, person } from './world.mjs'
const part = process.argv[2], D = ''
const c = await open({ size: [1160, 900] }), x = c.page, art = (n) => x.locator('article').nth(n - 1)
const inShadow = (n, sel, inner) => art(n).locator(sel).first().evaluate((e, i) => { const b = e.shadowRoot.querySelector(i); for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) b.dispatchEvent(new (t[0] === 'p' ? PointerEvent : MouseEvent)(t, { bubbles: true, composed: true, button: 0, cancelable: true })) }, inner)
const overStar = async (n) => { const b = await art(n).locator('[data-attentionx-star]').first().evaluate((e) => { const r = e.shadowRoot.querySelector('button.star').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 } }); await x.mouse.move(b.x, b.y, { steps: 4 }) }
try {
  if (part === 'x') {
    await c.shot('timeline' + D, x); await x.evaluate(() => scrollTo(0, 1000)); await wait(900); await c.shot('timeline2' + D, x); await x.evaluate(() => scrollTo(0, 0)); await wait(500)
    await inShadow(3, '[data-attentionx-chip=author]', 'button'); await wait(900); await c.shot('dialog' + D, x); await x.keyboard.press('Escape'); await wait(400)
    await inShadow(2, '[data-attentionx-star]', 'button.star'); await wait(900); await c.shot('rating' + D, x); await x.keyboard.press('Escape'); await wait(400)
    await art(1).locator('[data-attentionx-author-meta], [data-attentionx-score]').first().hover(); await wait(1200); await c.shot('scorecard' + D, x); await x.mouse.move(5, 5); await wait(500)
    // The card at the star: first what others said, then the same after Robin's own rating.
    await overStar(1); await wait(1200); await c.shot('starcard' + D, x); await x.mouse.move(5, 5); await wait(500)
    await c.ask('PUBLISH_RATING_STATEMENT', { subject: { type: 'i', value: `post:id:${posts[0].id}` }, score: '20', labels: ['misleading'], content: 'I asked for the test report. They blocked me.' }); await wait(2500)
    await x.bringToFront(); await overStar(1); await wait(1200); await c.shot('starcard-own' + D, x); await x.mouse.move(5, 5); await wait(500)
    await x.goto('https://x.com/tomas_example'); await x.waitForSelector('article [data-attentionx-chip]'); await wait(2500); await c.shot('profile' + D, x)
  }
  if (part === 'g') {
    for (const [mode, who] of [['path', 'omar'], ['graph', 'priya']]) { const g = await c.context.newPage(); await g.setViewportSize({ width: 1200, height: 760 }); const i = `user:id:${person[who].id}`; await g.goto(`chrome-extension://${c.id}/src/cockpit/index.html?mode=${mode}&focus=${encodeURIComponent('i:' + i)}&subjectType=i&subjectValue=${encodeURIComponent(i)}`); await wait(2500); await g.getByLabel('Collapse settings').click(); await wait(600); await g.mouse.move(600, 380); await g.mouse.wheel(0, mode === 'path' ? 260 : -200); await wait(900); await c.shot(`g-${mode}` + D, g); await g.close() }
  }
  if (part === 'p') {
    await c.panel.setViewportSize({ width: 400, height: 1000 })
    await c.user('priya'); await c.shot('p-xuser' + D); await c.user('tomas'); await c.shot('p-xuser2' + D)
    await c.panel.getByText('Confirmed by 2').click(); await wait(1200); await c.shot('p-binding' + D)
    await c.user('mira'); await c.panel.getByText('Verified', { exact: true }).click(); await wait(1200); await c.shot('p-binding-verified' + D); await c.panel.getByText('Choose another Nostr user').click(); await wait(900); await c.shot('p-binding-choose' + D)
    await c.key('priya'); await c.shot('p-nostr' + D)
    await x.bringToFront(); await inShadow(1, '[data-attentionx-gutter]', 'button'); await wait(1200); await c.shot('p-post' + D); await c.shot('selected' + D, x)
    await c.panel.setViewportSize({ width: 400, height: 760 }); await c.user('ned'); await c.shot('p-none' + D)

  }
} catch (e) { console.log(part, e.message.slice(0, 600)) } finally { await c.stop() } process.exit()
