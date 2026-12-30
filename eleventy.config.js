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
    return `<div class="sees ${kind}"><p class="sees-title">${title}</p>\n\n${content}\n\n</div>`
  })
  config.addPairedShortcode('tip', (content) => `<div class="tip">\n\n${content}\n\n</div>`)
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
  const toc = (html) => [...(html ?? '').matchAll(/<h2[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map(([, id, text]) => ({ id, text: text.replace(/<[^>]+>/g, '') }))
  config.addFilter('toc', toc)
  config.addTransform('list', (html, out) => (html.includes?.('<!--list-->') ? html.replace('<!--list-->', `<ul>${toc(html.split('class="prose')[1]).map((h) => `<li><a href="#${h.id}">${h.text}</a></li>`).join('')}</ul>`) : html))
  // Curly apostrophes and quotes in running text, and tables that scroll on a phone.
  const label = (html) => html.replace(/<table>[\s\S]*?<\/table>/g, (table) => {
    const heads = [...table.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim())
    return table.replace(/<tr>[\s\S]*?<\/tr>/g, (row) => { let i = 0; return row.replace(/<td>/g, () => { const head = heads[i++]; return i > 1 && head ? `<td data-label="${head}">` : '<td>' }) })
  })
  const curl = (html) => { let raw = 0; return html.split(/(<[^>]+>)/).map((part) => { if (/^<(pre|code|script|style)\b/.test(part)) raw++; else if (/^<\/(pre|code|script|style)>/.test(part)) raw--; else if (!raw && part[0] !== '<') return part.replace(/(\w)(?:'|&#39;)(\w)/g, '$1’$2'); return part }).join('') }
  config.addTransform('text', (html, out) => (out?.endsWith('.html') ? label(curl(html)).replace(/<table>/g, '<div class="table"><table>').replace(/<pre\b/g, '<pre tabindex="0"').replace(/<\/table>/g, '</table></div>') : html))

  return { dir: { input: 'src', output: '_site' }, markdownTemplateEngine: 'njk', htmlTemplateEngine: 'njk' }
}
