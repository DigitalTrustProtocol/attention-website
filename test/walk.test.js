import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { others, pill, rated, stars, walk } from '../lib/walk.js'
const world = JSON.parse(readFileSync(new URL('../src/_data/world.json', import.meta.url)))
const start = Object.fromEntries(world.start.map((k) => [k, 1]))

test('the answers on the front page are those of the extension', () => {
  const r = walk(start, world.claims)
  const says = Object.fromEntries(Object.entries(r).map(([k, v]) => [k, pill(v)]))
  // Read from the extension itself, with the same people. See the pictures in the manual.
  assert.equal(says.mira, 'Trusted by you')
  assert.equal(says.priya, 'Trusted · 2°')
  assert.equal(says.miracle, 'Distrusted · 2°')
  assert.equal(says.breaking, 'Mixed trust · 2°')
  assert.equal(says.omar, 'Trusted · 3°')
  assert.equal(says.ned, undefined)
  assert.equal(stars(rated(1, r, world.ratings).score), '0.5')
  assert.equal(stars(rated(2, r, world.ratings).score), '5')
  assert.equal(stars(rated(3, r, world.ratings).score), '4.5')
})
test('trust nobody, and nobody answers', () => assert.deepEqual(walk({}, world.claims), {}))
test('your own answer wins', () => {
  const r = walk({ ...start, miracle: 1, priya: -1 }, world.claims)
  assert.equal(pill(r.miracle), 'Trusted by you')
  assert.equal(pill(r.priya), 'Distrusted by you')
  assert.equal(r.omar, undefined, 'nobody else leads to Omar')
})
test('neutral is an answer, but no way further', () => {
  const r = walk({ mira: 0 }, world.claims)
  assert.equal(pill(r.mira), 'Neutral by you')
  assert.deepEqual(Object.keys(r), ['mira'])
})
test('what others wrote stays after your own answer, nearest first', () => {
  const about = (key) => world.claims.filter((c) => c.about === key), who = (list) => list.map((s) => `${s.who} ${s.degree}`)
  const before = others(about('miracle'), walk(start, world.claims)), after = others(about('miracle'), walk({ ...start, miracle: 1 }, world.claims))
  assert.deepEqual(who(before), ['mira 1', 'aiko 1'])
  assert.deepEqual(after, before)
  assert.deepEqual(who(others(world.ratings.filter((r) => r.post === 1), walk(start, world.claims))), ['mira 1', 'aiko 1'])
  assert.deepEqual(others(about('miracle'), walk({ kai: 1 }, world.claims)), [], 'strangers are never heard')
})
