import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { pill, rated, stars, verdict, walk } from './lib/walk.js'

const json = (file) => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'))
const escape = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const slug = (s) => s.toLowerCase().replace(/<[^>]+>|&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export default function (config) {
  const words = json('./src/_data/words.json'), world = json('./src/_data/world.json')

  config.addPassthroughCopy({ 'src/assets': 'assets', 'lib/walk.js': 'assets/js/walk.js', CNAME: 'CNAME' })
  config.addWatchTarget('./lib/')

  /** Words from the extension's own language file. An unknown name stops the build. */
  const word = (key, params = {}) => {
    if (!(key in words)) throw new Error(`The extension has no text "${key}". Look in src/_data/words.json.`)
    return words[key].replace(/\{(\w+)\}/g, (_, name) => params[name] ?? `{${name}}`)
  }
  config.addShortcode('w', (key, params) => `<b class="ui">${escape(word(key, params))}</b>`)
  config.addShortcode('says', (key, params) => `<q class="says">${escape(word(key, params))}</q>`)
  config.addFilter('word', word)

  /** A picture of the extension, light and dark. */
  config.addAsyncShortcode('shot', async (name, alt, caption, look = '') => {
    if (!alt) throw new Error(`The picture ${name} has no description`)
    const file = (theme) => path.join('src/assets/shots', theme, `${name}.webp`)
    const { width, height } = await sharp(file('light')).metadata()
    const dark = existsSync(file('dark')) ? `<source srcset="/assets/shots/dark/${name}.webp" media="(prefers-color-scheme: dark)">` : ''
    const w = Math.round(width / 2), h = Math.round(height / 2), kind = look || (w > 520 ? 'wide' : 'panel')
    return `<figure class="shot ${kind}" style="--w:${w}px"><picture>${dark}<img src="/assets/shots/light/${name}.webp" alt="${escape(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"></picture>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`
  })

  /** Who can see it: "private" stays in the browser, "public" everybody can read. */
  config.addPairedShortcode('sees', (content, kind) => {
    const title = { public: 'Everybody can see this', private: 'Only you see this', both: 'Part of this is public' }[kind]
    if (!title) throw new Error(`sees: unknown kind "${kind}"`)
    return `<aside class="sees ${kind}"><p class="sees-title">${title}</p>\n\n${content}\n\n</aside>`
  })
  config.addPairedShortcode('tip', (content) => `<aside class="tip">\n\n${content}\n\n</aside>`)
  config.addPairedShortcode('steps', (content) => `<div class="steps">\n\n${content}\n\n</div>`)

  // The first drawing of the living timeline is made here, so it is there without scripts.
  const start = Object.fromEntries(world.start.map((key) => [key, 1])), trusted = walk(start, world.claims)
  config.addGlobalData('live', {
    people: Object.fromEntries(world.people.map((p) => [p.key, { ...p, pill: pill(trusted[p.key]), verdict: trusted[p.key]?.verdict ?? 'none', own: trusted[p.key]?.own ?? '', degree: trusted[p.key]?.degree }])),
    posts: Object.fromEntries(world.posts.map((p) => { const r = rated(p.n, trusted, world.ratings); return [p.n, { ...p, stars: r.score == null ? '' : stars(r.score), tone: verdict(r.score) }] })),
  })
  config.addFilter('short', (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '')}K` : String(n)))
  config.addFilter('ago', (min) => (min < 60 ? `${min}m` : `${Math.round(min / 60)}h`))
  config.addFilter('json', (value) => JSON.stringify(value).replace(/</g, '\\u003c'))
  config.addFilter('pick', (all, list) => list.map((n) => all[n]))

  config.addCollection('manual', (api) => api.getFilteredByTag('manual').sort((a, b) => a.data.order - b.data.order))

  // Every heading gets an anchor, and pages can list theirs.
  config.amendLibrary('md', (md) => {
    md.set({ html: true, typographer: false })
    md.core.ruler.push('anchors', (state) => {
      state.tokens.forEach((token, i) => { if (token.type === 'heading_open' && !token.attrGet('id')) token.attrSet('id', slug(state.tokens[i + 1].content.replace(/\{[{%].*?[%}]\}/g, ''))) })
    })
  })
  config.addFilter('toc', (html) => [...(html ?? '').matchAll(/<h2[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map(([, id, text]) => ({ id, text: text.replace(/<[^>]+>/g, '') })))
  config.addTransform('tables', (html, out) => (out?.endsWith('.html') ? html.replace(/<table>/g, '<div class="table" tabindex="0" role="region" aria-label="Table"><table>').replace(/<\/table>/g, '</table></div>') : html))

  return { dir: { input: 'src', output: '_site' }, markdownTemplateEngine: 'njk', htmlTemplateEngine: 'njk' }
}
