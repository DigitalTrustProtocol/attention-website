// The living timeline on the front page. The same calculation as in the extension, on invented people.
import { others, pill, rated, stars, verdict, walk } from './walk.js'

const $ = (s, from = document) => from.querySelector(s), $$ = (s, from = document) => [...from.querySelectorAll(s)]
const world = JSON.parse($('#world').textContent), people = Object.fromEntries(world.people.map((p) => [p.key, p]))
const live = $('#live'), feed = $('#feed'), dialog = $('#say'), hint = $('#hint'), wires = $('#wires')
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const mine = Object.fromEntries(world.start.map((k) => [k, 1])), myRatings = {}
let answers = {}
document.documentElement.classList.add('js')

const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e }
const first = (key) => people[key].name.split(' ')[0]
const MARKS = { 1: '<path d="M36 66l18 18 38-38"/>', '-1': '<path d="M64 36v40"/><circle class="dot" cx="64" cy="94" r="7"/>', 0: '<circle cx="64" cy="64" r="38" opacity=".28"/><circle cx="64" cy="64" r="24"/><circle class="dot" cx="64" cy="64" r="11"/>' }

// Where each face belongs. The ring is the number of steps from you.
const RADIUS = [0, 82, 158, 226], AROUND = { mira: -112, jonas: 12, aiko: 128, priya: -158, tomas: -18, lena: 118, greta: 38, miracle: 172, breaking: -72, omar: -148, kai: 14, poet: 128, ned: 62 }
const NEAR = { 1: { mira: -110, jonas: 10, aiko: 130 } }
function place() {
  const spots = {}, rings = {}
  for (const key of Object.keys(AROUND)) {
    const degree = answers[key]?.degree, r = degree ? RADIUS[Math.min(degree, 3)] : 252;
    (rings[r] ??= []).push({ key, angle: ((NEAR[degree]?.[key] ?? AROUND[key]) * Math.PI) / 180 })
  }
  for (const [radius, faces] of Object.entries(rings)) {
    // Push faces apart that would lie on top of each other.
    const r = Number(radius), room = Math.min(84 / r, (2 * Math.PI) / faces.length)
    for (let round = 0; round < 60; round++) for (const a of faces) for (const b of faces) {
      if (a.key >= b.key) continue
      const apart = Math.atan2(Math.sin(b.angle - a.angle), Math.cos(b.angle - a.angle)), missing = room - Math.abs(apart)
      if (missing > .001) { const push = ((apart < 0 ? -1 : 1) * missing) / 2; a.angle -= push; b.angle += push }
    }
    for (const { key, angle } of faces) spots[key] = [280 + r * Math.cos(angle), 250 + r * Math.sin(angle) * (r === 252 ? .93 : 1)]
  }
  for (const node of $$('[data-node]')) {
    const key = node.dataset.node, [x, y] = spots[key]
    node.style.setProperty('--x', `${(x / 560) * 100}%`); node.style.setProperty('--y', `${(y / 500) * 100}%`)
    node.dataset.verdict = answers[key]?.verdict ?? 'none'
    node.setAttribute('aria-label', `${people[key].name}: ${pill(answers[key]) || 'No connection'}. Trust or distrust`)
  }
  spots.you = [280, 250]
  wires.replaceChildren(...Object.entries(answers).flatMap(([key, a]) => a.says.filter((s) => spots[s.who] && spots[key]).map((s) => {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'path'), [a1, b1] = spots[s.who], [a2, b2] = spots[key]
    line.setAttribute('d', `M${a1} ${b1}L${a2} ${b2}`); line.setAttribute('class', `wire ${s.value === 1 ? 'yes' : 'no'}`)
    return line
  })))
}

function draw() {
  answers = walk(mine, world.claims)
  for (const post of $$('.post', feed)) {
    const a = answers[post.dataset.who], says = pill(a), r = rated(Number(post.dataset.post), answers, world.ratings, myRatings[post.dataset.post])
    const before = post.dataset.verdict + post.dataset.tone + post.dataset.own
    post.dataset.verdict = a?.verdict ?? 'none'; post.dataset.own = a?.own ?? ''; post.dataset.tone = verdict(r.score)
    const p = $('.pill', post); p.textContent = says; p.hidden = !says
    $('.chip svg', post).innerHTML = `<rect width="128" height="128" rx="28"/>${MARKS[a?.own || 0]}`
    $('.score', post).textContent = r.score == null ? '' : stars(r.score)
    $('.rate', post).setAttribute('aria-label', r.score == null ? 'Not rated yet. Rate this post' : `Rated ${stars(r.score)} of 5 stars. Rate this post`)
    if (before !== post.dataset.verdict + post.dataset.tone + post.dataset.own) { post.classList.remove('new'); void post.offsetWidth; post.classList.add('new') }
  }
  place()
}

function tell(text) { hint.textContent = text }
function changed(key) {
  const before = answers; draw()
  const wave = $('.wave'); wave.classList.remove('go-on'); void wave.getBoundingClientRect(); if (mine[key] === 1) wave.classList.add('go-on')
  const now = Object.keys(answers), new_ = now.filter((k) => k !== key && !before[k]), lost = Object.keys(before).filter((k) => k !== key && !answers[k])
  const list = (keys) => keys.length > 3 ? `${keys.slice(0, 2).map(first).join(', ')} and ${keys.length - 2} more` : keys.map(first).join(keys.length === 2 ? ' and ' : ', ')
  if (!Object.values(mine).includes(1)) tell('You trust nobody now, so nobody tells you anything. Click a face to start again.')
  else if (new_.length) tell(`You now also hear about ${list(new_)}.`)
  else if (lost.length) tell(`You no longer hear about ${list(lost)}. Only ${first(key)} led you there.`)
  else tell(mine[key] == null ? `You took back what you said about ${first(key)}.` : `Your own answer about ${first(key)} now comes before all others.`)
  show('people')
}

const face = (key, size) => el('img', { src: `/assets/faces/${key}.svg`, alt: '', width: size, height: size })
const head = (img, title, badge, tone) => {
  const top = el('div', { className: 'say-top' }), text = el('div'), close = el('form', { method: 'dialog' })
  text.dataset.verdict = tone; text.append(el('b', { id: 'say-name', textContent: title }), el('br'), el('span', { className: 'pill', textContent: badge }))
  close.append(el('button', { className: 'close', ariaLabel: 'Close', textContent: '✕' })); top.append(img, text, close); return top
}
const reasons = (says, words) => el('ul', { className: 'why' }, ...says.filter((s) => people[s.who]).map((s) => el('li', {}, face(s.who, 26), el('span', {}, el('b', { textContent: first(s.who) }), el('small', { textContent: ` ${s.degree}°` }), ` ${words(s)}`, ...(s.why ? [el('br'), el('i', { textContent: `“${s.why}”` })] : [])))))
const said = (says, words, none) => says.length ? [reasons(says, words)] : none ? [el('p', { className: 'why', textContent: none })] : []
const note = () => el('p', { className: 'note', textContent: 'Only a game here. In Attention, your answer is public.' })

function askTrust(key) {
  const a = answers[key], row = el('div', { className: 'three' })
  for (const [value, text] of [[1, 'Trust'], [0, 'Neutral'], [-1, 'Distrust']]) {
    const b = el('button', { type: 'button', textContent: text, onclick: () => { mine[key] = value; dialog.close(); changed(key) } }); b.dataset.say = value; b.setAttribute('aria-pressed', mine[key] === value); row.append(b)
  }
  dialog.replaceChildren(head(face(key, 48), people[key].name, pill(a) || 'No connection', a?.verdict ?? 'none'),
    ...(a?.own != null ? [el('p', { className: 'why', textContent: 'This is your own answer. It comes before all others.' })] : []),
    ...said(others(world.claims.filter((s) => s.about === key), answers), (s) => (s.value === 1 ? 'trusts them.' : 'distrusts them.'), a ? '' : 'Nobody you trust has said anything about them.'), row,
    el('button', { type: 'button', className: 'take', textContent: 'Retract my statement', hidden: mine[key] == null, onclick: () => { delete mine[key]; dialog.close(); changed(key) } }), note())
  dialog.showModal()
}
const LABELS = [['Insightful', 100], ['AI slop', 40], ['Genuine', 80], ['Misleading', 20], ['Funny', 60], ['Spam', 0]]
function askRating(n, who) {
  const r = rated(n, answers, world.ratings, myRatings[n]), grid = el('div', { className: 'labels' })
  const set = (score) => { if (score == null) delete myRatings[n]; else myRatings[n] = score; dialog.close(); draw(); show('people'); tell(score == null ? 'You took back your rating.' : 'You rated the post. People who trust you would now see it.') }
  for (const [text, score] of LABELS) { const b = el('button', { type: 'button', onclick: () => set(score) }, el('span', { textContent: text }), el('span', { textContent: `${score / 20}★` })); b.style.color = `var(--${{ trusted: 'good', mixed: 'mix', distrusted: 'bad' }[verdict(score)]})`; b.setAttribute('aria-pressed', myRatings[n] === score); grid.append(b) }
  dialog.replaceChildren(head(face(who, 48), 'Rate this post', r.score == null ? 'Not rated yet' : `${r.own ? 'Rated by you' : 'Rated'} ${stars(r.score)} ★`, verdict(r.score)),
    ...said(others(world.ratings.filter((s) => s.post === n), answers), (s) => `gave it ${s.score / 20}★`), grid, el('button', { type: 'button', className: 'take', textContent: 'Retract my rating', hidden: myRatings[n] == null, onclick: () => set(null) }), note())
  dialog.showModal()
}

function show(view) {
  live.classList.toggle('crowd', view === 'crowd')
  for (const b of $$('[data-view]')) b.setAttribute('aria-pressed', String(b.dataset.view === view))
}
let touched = false
live.addEventListener('click', (event) => {
  const b = event.target.closest('button'); if (!b) return
  touched = true
  if (b.dataset.view) show(b.dataset.view)
  if (b.dataset.node) askTrust(b.dataset.node)
  const post = b.closest('.post')
  if (b.dataset.do === 'trust') askTrust(post.dataset.who)
  if (b.dataset.do === 'rate') askRating(Number(post.dataset.post), post.dataset.who)
})
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close() })

$$('.post', feed).forEach((post, i) => post.style.setProperty('--i', Math.min(i, 6)))
draw(); for (const post of $$('.post.new', feed)) post.classList.remove('new')
// First what everybody sees, then what your people say.
if (!calm) { show('crowd'); setTimeout(() => { if (!touched) show('people') }, 1700) }

// The explanation of the marks: point at a part, and it lights up in the post.
const sample = $('#sample .post')
for (const b of $$('#parts button')) {
  const on = () => { for (const x of $$('.spot', sample)) x.classList.remove('spot'); for (const x of $$('#parts .on')) x.classList.remove('on'); b.classList.add('on'); const side = b.dataset.part === 'side'; sample.classList.toggle('spot-side', side); if (!side) $(b.dataset.part, sample).classList.add('spot') }
  b.addEventListener('pointerenter', on); b.addEventListener('focus', on); b.addEventListener('click', on)
}
