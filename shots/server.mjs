import { createServer } from 'node:https'; import { readFileSync } from 'node:fs'
import { people, person, posts } from './world.mjs'; import { face, art, banner } from './art.mjs'
const html = readFileSync('index.html'), app = readFileSync('app.js'), byId = new Map(people.map((p) => [p.id, p])), byHandle = new Map(people.map((p) => [p.handle, p]))
export const npubOf = {} // handle -> npub, filled by the shooter
const base = Date.now()
const icon = (u) => `https://pbs.twimg.com/profile_images/${u.id}/face_normal.jpg`
const userJson = (u) => ({ __typename: 'User', rest_id: u.id, is_blue_verified: Boolean(u.blue), core: { screen_name: u.handle, name: u.name }, avatar: { image_url: icon(u) },
  legacy: { screen_name: u.handle, name: u.name, profile_image_url_https: icon(u), profile_banner_url: `https://pbs.twimg.com/profile_banners/${u.id}/1700000000`, description: u.bio + (npubOf[u.handle] ? ` ${npubOf[u.handle]}` : ''), followers_count: 1200 } })
const tweet = (p) => { const u = person[p.who], end = p.art ? ' https://t.co/fakepic' : '', at = new Date(base - p.min * 60000)
  return { __typename: 'Tweet', rest_id: p.id, core: { user_results: { result: userJson(u) } }, art: p.art, legacy: { full_text: p.text + end, display_text_range: [0, p.text.length], created_at: at.toUTCString(), reply_count: p.reply, retweet_count: p.repost, favorite_count: p.like, id_str: p.id, user_id_str: u.id, ...(p.art ? { extended_entities: { media: [{ type: 'photo', media_url_https: `https://pbs.twimg.com/media/Art-${p.art}.jpg` }] } } : {}) } } }
const entries = (list) => [{ type: 'TimelineAddEntries', entries: [...list.map((p) => ({ entryId: `${p.ad ? 'promoted-tweet' : 'tweet'}-${p.id}`, sortIndex: p.id, content: { __typename: 'TimelineTimelineItem', entryType: 'TimelineTimelineItem', itemContent: { __typename: 'TimelineTweet', itemType: 'TimelineTweet', tweet_results: { result: tweet(p) }, ...(p.ad ? { promotedMetadata: { impressionId: 'x' } } : {}) } } })), { entryId: 'cursor-bottom-0', content: { __typename: 'TimelineTimelineCursor', entryType: 'TimelineTimelineCursor', cursorType: 'Bottom', value: '0' } }] }]
const ops = {
  HomeTimeline: () => ({ home: { home_timeline_urt: { instructions: entries(posts) } } }),
  UserByScreenName: (v) => ({ user: { result: byHandle.has(v.screen_name.toLowerCase()) ? userJson(byHandle.get(v.screen_name.toLowerCase())) : { __typename: 'UserUnavailable' } } }),
  UserTweets: (v) => ({ user: { result: { __typename: 'User', timeline: { timeline: { instructions: entries(posts.filter((p) => person[p.who].id === v.userId)) } } } } }),
  TweetDetail: (v) => ({ threaded_conversation_with_injections_v2: { instructions: entries([posts.find((p) => p.id === v.focalTweetId)]) } }),
  UsersByRestIds: (v) => ({ users: v.userIds.map((id) => ({ result: userJson(byId.get(id)) })) }),
}
export const start = (port) => { const s = createServer({ key: readFileSync('out/key.pem'), cert: readFileSync('out/cert.pem') }, (req, res) => {
  const url = new URL(req.url, 'https://x.com'), send = (b, t, c = 200) => { res.writeHead(c, { 'content-type': t, 'cache-control': 'no-store' }); res.end(b) }
  const id = url.pathname.match(/\/(\d{10,})\//)?.[1]
  if (url.pathname.startsWith('/profile_banners/')) return send(banner(byId.get(id).look), 'image/svg+xml')
  if (url.pathname.startsWith('/profile_images/')) return send(face(byId.get(id).look), 'image/svg+xml')
  if (url.pathname.startsWith('/media/')) return send(art[url.pathname.match(/Art-(\w+)/)[1]], 'image/svg+xml')
  if (url.pathname === '/app.js') return send(app, 'text/javascript')
  const op = url.pathname.match(/^\/i\/api\/graphql\/[^/]+\/(\w+)$/)?.[1]
  if (op) return ops[op] ? send(JSON.stringify({ data: ops[op](JSON.parse(url.searchParams.get('variables') ?? '{}')) }), 'application/json') : send('{}', 'application/json', 404)
  send(html, 'text/html; charset=utf-8')
}).listen(port, '127.0.0.1'); return () => s.close() }
