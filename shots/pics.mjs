import sharp from 'sharp'; import { existsSync } from 'node:fs'
const to = '../src/assets/shots'
// name in the site: [source, left, top, width, height] in page pixels. No numbers: the whole picture.
const P = {
  'timeline': ['timeline', 176, 0, 984, 760], 'dialog': ['dialog', 176, 60, 780, 560], 'rating': ['rating', 380, 300, 600, 470], 'score-card': ['scorecard', 188, 52, 740, 290], 'star-card': ['starcard', 188, 286, 790, 280], 'star-card-own': ['starcard-own', 188, 286, 790, 340], 'page-fault': ['f-fault', 0, 0, 400, 200], 'bio-confirm': ['c-question'], 'profile': ['profile', 188, 100, 600, 420],
  'x-user': ['p-xuser', 0, 0, 400, 790], 'nostr-user': ['p-nostr', 0, 0, 400, 700], 'x-post': ['p-post'], 'binding': ['p-binding', 0, 0, 400, 740], 'binding-verified': ['p-binding-verified', 0, 0, 400, 560], 'binding-choose': ['p-binding-choose', 0, 0, 400, 480], 'nobody': ['p-none', 0, 0, 400, 740], 'marked-post': ['selected', 184, 44, 612, 354],
  'path': ['g-path', 0, 0, 1200, 620], 'graph': ['g-graph', 0, 0, 1200, 660], 'home': ['s-home', 0, 0, 400, 500], 'settings': ['s-menu'], 'language': ['s-lang'], 'display': ['s-display', 0, 0, 400, 640], 'filters': ['s-display', 0, 506, 400, 306], 'keys': ['s-keys'], 'key': ['s-key'], 'security': ['s-security', 0, 0, 400, 430], 'accounts': ['s-bindings'], 'connect': ['s-connect', 0, 0, 400, 580], 'bio': ['s-bio', 0, 0, 400, 715], 'network': ['s-network', 0, 0, 400, 350], 'sync': ['s-sync', 0, 0, 400, 960], 'network-size': ['s-sync', 0, 940, 400, 170], 'reach': ['s-graph', 0, 0, 400, 610],
  'welcome': ['w-2', 0, 0, 400, 480], 'have-key': ['w-have', 0, 0, 400, 500], 'recover': ['w-recover', 0, 0, 400, 260], 'live-or-demo': ['w-mode', 0, 0, 400, 350], 'demo': ['d-home', 0, 0, 400, 500], 'impersonate': ['d-imp1', 0, 0, 400, 600], 'impersonating': ['d-imp2', 0, 0, 400, 420],
  'reports': ['r-list', 0, 0, 1160, 640], 'report-read': ['r-read', 0, 0, 1160, 700], 'report-new': ['r-new'], 'outbox': ['o-outbox', 0, 0, 1000, 460], 'delete': ['o-danger', 0, 0, 640, 620], 'warning': ['n-warn-card', 188, 100, 640, 650], 'warning-panel': ['n-warn-panel', 0, 0, 400, 460], 'volume': ['v-volume'], 'hidden': ['h-after', 176, 0, 984, 760], 'locked': ['l-lock', 0, 0, 400, 340],
}
const only = process.argv.slice(2)
await Promise.all(Object.entries(P).filter(([n]) => !only.length || only.includes(n)).flatMap(([name, [src, l, t, w, h]]) => ['light', 'dark'].map(async (theme) => {
  const file = `out${theme === 'dark' ? '-dark' : ''}/${src}.png`; if (!existsSync(file)) return console.log('missing', file)
  const m = await sharp(file).metadata(), s = sharp(file); if (w) s.extract({ left: l * 2, top: t * 2, width: Math.min(w * 2, m.width - l * 2), height: Math.min(h * 2, m.height - t * 2) })
  await s.webp({ quality: 84 }).toFile(`${to}/${theme}/${name}.webp`)
})))
