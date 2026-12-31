import { people, posts, trust, ratings } from './world.mjs'; import { face, art } from './art.mjs'; import { writeFileSync } from 'node:fs'
const to = process.argv[2], tight = (s) => s.replace(/ width="\d+" height="\d+"/, '').replace(/\n\s*/g, '')
for (const p of people) writeFileSync(`${to}/src/assets/faces/${p.key}.svg`, tight(face(p.look)))
for (const [k, v] of Object.entries(art)) writeFileSync(`${to}/src/assets/art/${k}.svg`, tight(v))
writeFileSync(`${to}/src/_data/world.json`, JSON.stringify({ note: 'Invented people. Any likeness is chance.', start: ['mira', 'jonas', 'aiko'], people: people.map(({ key, name, handle, bio, blue }) => ({ key, name, handle, bio, ...(blue ? { blue: true } : {}) })), posts: posts.map(({ id, ...p }, i) => ({ n: i + 1, ...p })), claims: trust.map(([who, about, value, why]) => ({ who, about, value, why })), ratings: ratings.map(([who, post, score, label, why]) => ({ who, post, score, label, why })) }, null, 1))
