(() => {
  if (document.cookie.includes('theme=dark')) document.documentElement.classList.add('dark')
  const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) v !== undefined && e.setAttribute(k, v); e.append(...kids.filter((k) => k != null)); return e }
  const d = { reply: 'M4 5h16v11h-9l-5 4v-4H4z', retweet: 'M5 9l3-3 3 3M8 6v9a3 3 0 0 0 3 3h3M19 15l-3 3-3-3M16 18V9a3 3 0 0 0-3-3h-3', like: 'M12 20S4 15 4 9.5A4 4 0 0 1 12 8a4 4 0 0 1 8 1.5C20 15 12 20 12 20z', bookmark: 'M7 4h10v16l-5-4-5 4z', v: 'M12 2.5l2.5 2 3.200-.2.8 3.100 2.700 1.700-1.200 2.900 1.200 2.900-2.700 1.700-.8 3.100-3.200-.2-2.500 2-2.500-2-3.200.2-.8-3.100-2.700-1.700 1.200-2.900-1.200-2.900 2.700-1.700.8-3.100 3.200.2zM8.500 12l2.500 2.500 4.500-5' }
  const svg = (k) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); if (k === 'v') { s.setAttribute('class', 'v'); s.setAttribute('data-testid', 'icon-verified'); s.setAttribute('aria-label', 'Verified account') } const p = document.createElementNS(s.namespaceURI, 'path'); p.setAttribute('d', d[k]); s.append(p); return s }
  const api = (op, v) => new Promise((ok, no) => { const x = new XMLHttpRequest(); x.open('GET', `https://x.com/i/api/graphql/abc/${op}?variables=${encodeURIComponent(JSON.stringify(v))}`); x.onload = () => ok(JSON.parse(x.responseText).data); x.onerror = no; x.send() })
  const me = decodeURIComponent(document.cookie.match(/twid=([^;]+)/)?.[1] ?? '').replace('u=', '')
  const name = (u) => u.core.name, handle = (u) => u.core.screen_name, short = (n) => n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K` : String(n)
  const ago = (t) => { const m = Math.max(1, Math.round((Date.now() - new Date(t)) / 60000)); return m < 60 ? `${m}m` : `${Math.round(m / 60)}h` }
  const nameLink = (u) => el('a', { href: `/${handle(u)}`, role: 'link' }, el('div', {}, el('div', { dir: 'ltr', class: 'name' }, el('span', {}, el('span', {}, name(u)))), u.is_blue_verified ? el('div', { dir: 'ltr', class: 'badge' }, el('span', {}, svg('v'))) : null))
  function article(t) {
    const u = t.core.user_results.result, status = `/${handle(u)}/status/${t.rest_id}`
    const button = (id, label, n) => el('button', { 'data-testid': id, 'aria-label': `${n ?? ''} ${label}`.trim(), type: 'button' }, svg(id), n == null ? '' : short(n))
    return el('article', { 'data-testid': 'tweet', role: 'article', tabindex: '0' },
      el('div', { 'data-testid': 'Tweet-User-Avatar' }, el('div', { 'data-testid': `UserAvatar-Container-${handle(u)}` }, el('a', { href: `/${handle(u)}`, role: 'link', 'aria-hidden': 'true', tabindex: '-1' }, el('img', { class: 'face', alt: '', src: u.avatar.image_url })))),
      el('div', { class: 'body' },
        el('div', { 'data-testid': 'User-Name' }, el('div', {}, el('div', {}, nameLink(u))), el('div', {}, el('div', { class: 'dim' }, el('div', {}, el('a', { href: `/${handle(u)}`, role: 'link', tabindex: '-1' }, el('div', { dir: 'ltr' }, el('span', {}, `@${handle(u)}`)))), t.ad ? null : el('div', { dir: 'ltr', 'aria-hidden': 'true' }, el('span', {}, '·')), t.ad ? null : el('div', {}, el('a', { href: status, role: 'link', dir: 'ltr' }, el('time', { datetime: new Date(t.legacy.created_at).toISOString() }, ago(t.legacy.created_at))))))),
        t.ad ? el('div', { dir: 'ltr', class: 'ad', style: 'top:12px' }, el('span', {}, 'Ad')) : null,
        el('div', { 'data-testid': 'tweetText', dir: 'auto', lang: 'en' }, el('span', {}, t.legacy.full_text.slice(...t.legacy.display_text_range))),
        t.art ? el('a', { href: t.ad ? 'https://shop.example/' : `${status}/photo/1`, role: 'link', style: 'display:block' }, el('div', { 'data-testid': 'tweetPhoto', 'aria-label': 'Image', style: 'overflow:hidden' }, el('img', { src: `https://pbs.twimg.com/media/Art-${t.art}.jpg?name=small`, alt: 'Image' }))) : null,
        el('div', { role: 'group', 'aria-label': 'post actions' }, button('reply', 'Replies. Reply', t.legacy.reply_count), button('retweet', 'reposts. Repost', t.legacy.retweet_count), button('like', 'Likes. Like', t.legacy.favorite_count), button('bookmark', 'Bookmark'))))
  }
  const cell = (u) => el('button', { 'data-testid': 'UserCell', class: 'cell', type: 'button' }, el('div', { 'data-testid': `UserAvatar-Container-${handle(u)}` }, el('img', { alt: '', src: u.avatar.image_url })), el('div', { class: 'who' }, el('div', {}, nameLink(u)), el('a', { href: `/${handle(u)}`, role: 'link', tabindex: '-1', class: 'dim' }, el('div', { dir: 'ltr' }, el('span', {}, `@${handle(u)}`)))), el('div', {}, el('div', { 'data-testid': `${u.rest_id}-follow`, role: 'button', class: 'follow', 'aria-label': `Follow @${handle(u)}` }, 'Follow')))
  const show = (list, ins) => { for (const e of ins[0].entries) { const t = e.content.itemContent?.tweet_results?.result; if (!t) continue; t.ad = Boolean(e.content.itemContent.promotedMetadata); list.append(el('div', { 'data-testid': 'cellInnerDiv' }, article(t))) } }
  async function start() {
    const self = (await api('UsersByRestIds', { userIds: [me] })).users[0].result, main = el('div', { class: 'main', 'data-testid': 'primaryColumn' }), side = el('div', { class: 'side', 'data-testid': 'sidebarColumn' })
    document.getElementById('react-root').append(el('header', { role: 'banner' }, el('nav', { 'aria-label': 'Primary' }, el('a', { href: '/home', 'data-testid': 'AppTabBar_Home_Link' }, 'Home'), el('a', { href: '/explore' }, 'Explore'), el('a', { href: '/notifications' }, 'Notifications'), el('a', { href: `/${handle(self)}`, 'data-testid': 'AppTabBar_Profile_Link', 'aria-label': 'Profile' }, 'Profile')),
      el('button', { 'data-testid': 'SideNav_AccountSwitcher_Button', class: 'acct', 'aria-label': 'Account menu' }, el('div', { 'data-testid': `UserAvatar-Container-${handle(self)}` }, el('img', { alt: name(self), src: self.avatar.image_url, width: '40' })), el('div', {}, el('div', { dir: 'ltr' }, el('span', {}, name(self))), el('div', { dir: 'ltr', class: 'dim' }, el('span', {}, `@${handle(self)}`))))), el('main', { role: 'main', style: 'display:flex' }, main, side))
    const [first, kind, id] = location.pathname.split('/').filter(Boolean), list = el('div')
    if (!first || first === 'home') { main.append(el('h2', {}, 'For you'), list); if (document.cookie.includes('twice=1')) { await api('HomeTimeline', { count: 20 }); await new Promise((r) => setTimeout(r, 1800)) } show(list, (await api('HomeTimeline', { count: 20 })).home.home_timeline_urt.instructions) }
    else if (kind === 'status') { main.append(el('h2', {}, 'Post'), list); show(list, (await api('TweetDetail', { focalTweetId: id })).threaded_conversation_with_injections_v2.instructions) }
    else {
      const u = (await api('UserByScreenName', { screen_name: first })).user.result; document.title = `${name(u)} (@${handle(u)}) / X`
      main.append(el('div', { class: 'hero' }, el('img', { alt: '', class: 'ban', src: u.legacy.profile_banner_url }), el('img', { alt: '', class: 'ph', src: u.avatar.image_url }), el('div', { 'data-testid': 'userActions' }), el('div', { 'data-testid': `${u.rest_id}-follow`, role: 'button', class: 'follow' }, 'Follow'),
        el('div', { 'data-testid': 'UserName' }, el('div', {}, el('div', { class: 'name-row' }, el('div', { dir: 'ltr' }, el('span', {}, el('span', {}, name(u)))), u.is_blue_verified ? el('span', { class: 'badge' }, svg('v')) : null)), el('div', { dir: 'ltr', class: 'dim' }, el('span', {}, `@${handle(u)}`))), el('div', { 'data-testid': 'UserDescription', dir: 'auto' }, el('span', {}, u.legacy.description))), list)
      show(list, (await api('UserTweets', { userId: u.rest_id })).user.result.timeline.timeline.instructions)
    }
    const seen = [...new Map((await api('HomeTimeline', { count: 20, cursor: 1 })).home.home_timeline_urt.instructions[0].entries.map((e) => e.content.itemContent?.tweet_results.result.core.user_results.result).filter(Boolean).map((u) => [handle(u), u])).values()]
    side.append(el('h2', {}, 'Who to follow'), ...['tomas_example', 'priya_example', 'ned_example'].map((h) => cell(seen.find((u) => handle(u) === h))))
  }
  start()
})()
