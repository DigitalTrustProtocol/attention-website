import { open, wait } from './client.mjs'
const c = await open({ account: false }), p = c.panel, click = async (t) => { await p.getByText(t, { exact: true }).first().click(); await wait(700) }
try {
  await p.setViewportSize({ width: 400, height: 620 }); await p.bringToFront(); await wait(1200); await c.shot('w-1')
  await click('Continue'); await c.shot('w-2')
  await click('Agree, I already have a key'); await wait(1500); await p.setViewportSize({ width: 400, height: 720 }); await c.shot('w-have'); await click('I have a recovery file'); await p.setViewportSize({ width: 400, height: 460 }); await c.shot('w-recover'); await back(); await click('I already have a key'); await click('Email / Password'); await p.setViewportSize({ width: 400, height: 640 }); await c.shot('w-email'); await back()
  async function back() { await p.reload(); await wait(1200) }
  await p.setViewportSize({ width: 400, height: 620 }); await click('Create my key'); await wait(1500); await c.shot('w-mode')
  await p.getByText('Made-up data').click(); await wait(5000); await p.setViewportSize({ width: 400, height: 560 }); await c.shot('d-home')
  await p.setViewportSize({ width: 400, height: 700 }); await c.user('priya'); await wait(500); await c.shot('d-imp1'); await click('Impersonate'); await c.shot('d-imp2')
} catch (e) { console.log('w', e.message.slice(0, 600)); await c.shot('w-err') } finally { await c.stop() } process.exit()
