// Looks at the finished pages in _site: dead links, missing texts, and things that must not be public.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('../', import.meta.url)), site = path.join(root, '_site'), problems = []
const files = (dir, skip = []) => readdirSync(dir).filter((f) => !skip.includes(f)).flatMap((f) => { const p = path.join(dir, f); return statSync(p).isDirectory() ? files(p, skip) : [p] })
const pages = new Map(files(site).filter((f) => f.endsWith('.html')).map((f) => [f, readFileSync(f, 'utf8')]))
const seen = { title: new Map(), description: new Map() }
const plain = (s) => s?.replace(/&amp;/g, '&')

for (const [file, html] of pages) {
  const name = path.relative(site, file).replaceAll('\\', '/'), bad = (text) => problems.push(`${name}: ${text}`)
  const body = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '')
  const title = html.match(/<title>([^<]+)/)?.[1], description = html.match(/<meta name="description" content="([^"]+)/)?.[1]
  for (const [kind, value] of Object.entries({ title, description })) { if (!value) bad(`no ${kind}`); else if (seen[kind].has(value)) bad(`same ${kind} as ${seen[kind].get(value)}`); seen[kind].set(value, name) }
  if (description?.length > 170) bad(`description has ${description.length} characters`)
  if ((body.match(/<h1\b/g) ?? []).length !== 1) bad('needs exactly one h1')
  let level = 1; for (const [, h] of body.matchAll(/<h([1-6])\b/g)) { if (h - level > 1) bad(`h${h} follows h${level}`); level = +h }
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]); for (const id of new Set(ids)) if (ids.filter((x) => x === id).length > 1) bad(`two elements with the id ${id}`)
  for (const [tag] of body.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(tag)) bad(`picture without alt: ${tag}`)
  if (/\{\{|\{%|%\}|undefined|\[object/.test(body.replace(/<pre[\s\S]*?<\/pre>/g, ''))) bad('something was not filled in')
  for (const [, , link] of html.matchAll(/\s(href|src|srcset)="([^"]*)"/g)) {
    if (/^(https:|mailto:)/.test(link)) continue
    const [to, anchor] = link.split('#'); let target = file
    if (to) { target = path.join(site, decodeURIComponent(to)); if (to.endsWith('/')) target = path.join(target, 'index.html'); if (!to.startsWith('/') || !existsSync(target)) { bad(`dead link ${link}`); continue } }
    if (anchor && !pages.get(target)?.includes(`id="${anchor}"`)) bad(`no place #${anchor} for ${link}`)
  }
  for (const [, url] of html.matchAll(/<(?:script|img|source|link rel="(?:stylesheet|preload)")[^>]*(?:src|href|srcset)="(https?:[^"]+)/g)) bad(`loads something from elsewhere: ${plain(url)}`)
}

// Nothing private in the repository. Keep the words general, because this file is public too.
const secret = [[/\b(?:10|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d+\.\d+\b/, 'an internal address'], [/\bnsec1[02-9ac-hj-np-z]{20,}/, 'a secret key'], [/BEGIN [A-Z ]*PRIVATE KEY/, 'a private key'], [/gh[pousr]_[A-Za-z0-9]{20,}/, 'a token'], [/[A-Z]:[\\/]Users[\\/]/i, 'a path of a computer'], [/[\w.+-]+@(?!trust\.dance|example\.|11ty|latest)[\w-]+\.(?:com|net|org|dk|de)\b/, 'an email address']]
for (const file of files(root, ['node_modules', '.git', '_site', 'out', 'out-dark', 'look'])) {
  if (/\.(webp|png|woff2)$/.test(file) || file.endsWith('package-lock.json')) continue
  const text = readFileSync(file, 'utf8'), name = path.relative(root, file)
  for (const [pattern, what] of secret) { const hit = text.match(pattern); if (hit && name !== path.join('scripts', 'check.mjs') && !/noreply@anthropic|words\.json|gabarito-license/.test(hit[0] + name)) problems.push(`${name}: ${what}: ${hit[0]}`) }
}
if (problems.length) { console.error(problems.join('\n')); console.error(`\n${problems.length} problems`); process.exit(1) }
console.log(`${pages.size} pages are fine`)
