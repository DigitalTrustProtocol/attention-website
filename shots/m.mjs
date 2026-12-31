import { open, wait, trustKey, trustX, say, signs, pk, sk, sha } from './client.mjs'; import * as relay from './relay.mjs'; import { posts, person } from './world.mjs'; import { finalizeEvent, nip19 } from 'nostr-tools'; import { npubOf } from './server.mjs'
const part = process.argv[2]
// Before the browser starts, as a live connection only hears what is new.
if (part === 'volume') for (let i = 0, noon = Math.floor(Date.now() / 86400000) * 86400 - 43200; i < 1100; i++) relay.put(finalizeEvent({ kind: 37914, created_at: noon - i, content: '', tags: [['d', sha(`post:id:${2000000000000000 + i}:x.com:`)], ['i', `post:id:${2000000000000000 + i}`], ['s', 'x.com'], ['score', '60'], ['k', 'post:id']] }, sk.greta))
const c = await open({ size: [1160, 900] }), x = c.page, p = c.panel, now = () => Math.floor(Date.now() / 1000)
const page = async (q, w = 1160, h = 800) => { const g = await c.context.newPage(); await g.setViewportSize({ width: w, height: h }); await g.goto(`chrome-extension://${c.id}/src/cockpit/index.html?${q}`); await wait(2500); return g }
try {
  if (part === 'problems') {
    const d = 86400, issue = (w, days, subject, text) => say(w, 1621, [['subject', subject], ['t', 'attention'], ['t', 'bug']], text, now() - days * d)
    const a = issue('mira', 1, '', 'The star stays grey after I rate a post.\n\nI rated a post with four stars. The star became green only after I reloaded the page. I expected it to change at once.')
    const b = issue('jonas', 3, '', 'Path opens an empty page in a small window.\n\nWhen the window is narrow, the settings cover the picture. I have to close them first.'), e = issue('aiko', 6, '', 'Could the filter remember what I typed?\n\nIt is empty again when I come back to the same person.')
    issue('omar', 9, '', 'German text is cut off on the button for the recovery file.'); issue('ned', 2, '', 'BUY SOFT SOCKS'); say('jonas', 1111, [['e', a.id], ['t', 'attention'], ['K', '1621'], ['E', a.id], ['k', '1621']], 'Same here, only on long posts.', now() - 40000); say('aiko', 1631, [['e', b.id], ['t', 'attention']], 'Works in the new build.', now() - d)
    const g = await page('page=problems'); await c.shot('r-list', g); await g.getByText('The star stays grey').first().click(); await wait(1200); await c.shot('r-read', g)
    await g.getByRole('button', { name: 'Report a problem' }).first().click(); await wait(700); await g.locator('textarea').first().fill('The panel closes when I switch the window.'); await wait(1800); await c.shot('r-new', g)
  }
  if (part === 'outbox') {
    await c.ask('SET_PUBLISH_DELAY', { seconds: 300 }); await c.ask('PUBLISH_TRUST_STATEMENT', { subject: { type: 'i', value: `user:id:${person.kai.id}` }, value: '1', delegate: true, content: 'Good eyes on the harbor.' }); await wait(500)
    await c.ask('PUBLISH_RATING_STATEMENT', { subject: { type: 'i', value: `post:id:${posts[6].id}` }, score: '80', labels: ['genuine'] }).catch((e) => console.log(e.message))
    const g = await page('page=outbox', 1000, 560); await c.shot('o-outbox', g); const z = await page('page=danger', 1000, 620); await c.shot('o-danger', z)
  }
  if (part === 'warn') {
    await c.ask('PUBLISH_TRUST_STATEMENT', { subject: { type: 'i', value: `user:id:${person.kai.id}` }, value: '1', delegate: true }); await wait(1500)
    trustX('mira', 'kai', -1, 'The account was sold. It only posts ads now.', now()); trustX('jonas', 'kai', -1, 'This is not Kai any more.', now()); await wait(1500); await c.ask('START_WOT_SYNC').catch(() => {}); await wait(5000)
    await x.goto('https://x.com/kai_example'); await x.waitForSelector('article [data-attentionx-chip]'); await wait(2500); await c.shot('n-warn-x', x); await x.locator('article [data-attentionx-author-meta]').first().hover(); await wait(1200); await c.shot('n-warn-card', x)
    await p.setViewportSize({ width: 400, height: 760 }); await c.user('kai'); await c.shot('n-warn-panel')
  }
  if (part === 'fault') {
    await c.ask('REPORT_PAGE_CHECK', { result: 'accounts' }); await c.ask('REPORT_PAGE_CHECK', { result: 'accounts' }); await p.setViewportSize({ width: 400, height: 640 }); await wait(500); await c.shot('f-fault')
  }
  if (part === 'confirm') { // Robin has put the key in the X bio.
    const me = (await c.ask('GET_OPERATOR_X_BINDINGS')).find((r) => r.twitterId === person.robin.id) ?? {}; const key = me.pubkey ?? (await c.ask('GET_STATE')).pubkey
    npubOf[person.robin.handle] = nip19.npubEncode(key); await x.goto('https://x.com/robin_example'); await wait(3500); await p.bringToFront(); await p.reload(); await wait(1500); await p.setViewportSize({ width: 400, height: 900 })
    await p.locator('button[aria-label="Menu"]').click(); await wait(400); await p.getByText('My X accounts', { exact: true }).first().click(); await wait(800); await c.shot('c-accounts'); await p.getByText('Detail', { exact: true }).click(); await wait(600); await c.shot('c-detail')
    await p.getByText('Update Bio', { exact: true }).click(); await wait(1500); await p.setViewportSize({ width: 400, height: 1100 }); await c.shot('c-question', p.locator('li').filter({ hasText: 'Is this your account?' }).last())
  }
  if (part === 'volume') {
    await p.setViewportSize({ width: 400, height: 640 }); await c.key('greta'); await wait(800); await c.shot('v-volume')
  }
  if (part === 'hide') {
    await c.shot('h-before', x); await p.evaluate(async () => { const k = 'xAugmentationFeatures', v = (await chrome.storage.local.get(k))[k] ?? {}; await chrome.storage.local.set({ [k]: { ...v, trustFilters: { trusted: false, mixed: false, distrusted: true, none: false } } }) }); await wait(600); await x.reload(); await wait(500); await c.context.addCookies([{ name: 'twice', value: '1', domain: '.x.com', path: '/', secure: true }]); await x.reload(); await x.waitForSelector('article [data-attentionx-chip]'); await wait(2500); await c.shot('h-after', x)
  }
  if (part === 'lock') {
    await p.setViewportSize({ width: 400, height: 640 }); await c.raw({ method: 'vault_setAutoLock', params: { ms: 900000, password: 'a long invented one' } }); await c.raw({ method: 'vault_lock', params: {} }); await p.reload(); await wait(1500); await c.shot('l-lock')
  }
} catch (e) { console.log(part, e.message.slice(0, 500)) } finally { await c.stop() } process.exit()
