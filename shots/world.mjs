// Invented people only. Ids far above any that X has given out, handles that say "example".
const id = (n) => String(8888000000000000000n + BigInt(n))
const P = (n, key, name, bio, look, more = {}) => ({ id: id(n), key, name, handle: `${key}_example`, bio, look, ...more })
export const people = [
  P(1, 'robin', 'Robin Vale', 'Reads more than is good for anyone.', { bg: '#0d9488', skin: '#f1c9a5', hair: '#3b2a20', style: 'short', shirt: '#f4f7f6' }),
  P(2, 'mira', 'Mira Holt', 'Teaches physics. Grows too many tomatoes.', { bg: '#f6b93b', skin: '#c98d62', hair: '#22160f', style: 'bun', shirt: '#7a22cf', glasses: 1 }, { blue: 1 }),
  P(3, 'jonas', 'Jonas Brandt', 'Local news, by bicycle.', { bg: '#7fb2d9', skin: '#f3cfb0', hair: '#b4632b', style: 'beard', shirt: '#17324d' }),
  P(4, 'aiko', 'Aiko Tan', 'Batteries, mostly. Birds on Sundays.', { bg: '#ef8e7d', skin: '#f0c7a0', hair: '#14120f', style: 'bob', shirt: '#0f3d38' }, { blue: 1 }),
  P(5, 'priya', 'Priya Nair', 'Nurse. Reads the study, not only the headline.', { bg: '#9ad1b5', skin: '#a56a43', hair: '#1b110c', style: 'long', shirt: '#e5484d' }),
  P(6, 'tomas', 'Tomas Vidal', 'Old maps and older bridges.', { bg: '#c9b7ea', skin: '#d9a77c', hair: '#8d8d8d', style: 'bald', shirt: '#44506b', glasses: 1, beard: '#8d8d8d' }),
  P(7, 'lena', 'Lena Fisk', 'Open source. Closed laptop at five.', { bg: '#33506b', skin: '#f6d7bf', hair: '#e2b04a', style: 'long', shirt: '#0d9488' }),
  P(8, 'omar', 'Omar Idris', 'Weather, explained slowly.', { bg: '#f2d6a2', skin: '#7a4a2d', hair: '#120c09', style: 'curly', shirt: '#2c7a72' }),
  P(9, 'greta', 'Greta Olsen', 'I read the budget so you can sleep.', { bg: '#b9d3c4', skin: '#f4d3bb', hair: '#c9c4bd', style: 'bob', shirt: '#8b3a62', glasses: 1 }),
  P(10, 'miracle', 'Miracle Battery Daily', 'The future they do not want you to see.', { logo: 'bolt', bg: '#111827', fg: '#facc15' }, { blue: 1 }),
  P(11, 'breaking', 'Breaking 24/7', 'First. Always first.', { logo: 'bang', bg: '#c81e3a', fg: '#ffffff' }, { blue: 1 }),
  P(12, 'ned', 'Ned Ashby', 'New here.', { bg: '#d8dee3', skin: '#efc3a0', hair: '#5a4030', style: 'short', shirt: '#5f7d95' }),
  P(13, 'kai', 'Kai Winter', 'Harbor, coffee, gulls.', { bg: '#5aa7a7', skin: '#e2b48c', hair: '#2a2320', style: 'curly', shirt: '#f2b705' }),
  P(14, 'poet', 'Leadership Poems', 'Ten lessons a day.', { logo: 'quote', bg: '#4c1d95', fg: '#e9d5ff' }),
  P(15, 'socks', 'Soft Socks Co.', 'Socks. Soft ones.', { logo: 'sock', bg: '#fde2d3', fg: '#b4532a' }),
]
export const person = Object.fromEntries(people.map((p) => [p.key, p]))
const T = (n, who, min, text, counts, more = {}) => ({ id: String((BigInt(Date.now() - min * 60000) - 1288834974657n) << 22n), who, min, text, reply: counts[0], repost: counts[1], like: counts[2], ...more })
export const posts = [
  T(1, 'miracle', 24, 'This new battery charges in 9 seconds and lasts 40 years. Car makers are FURIOUS. Share before they delete it!!', [2104, 11902, 48213], { art: 'battery' }),
  T(2, 'tomas', 41, 'Found it. The map from 1783 shows a second bridge, where everybody says there never was one. I walked down this morning, and the stones are still in the river.', [2, 1, 6], { art: 'bridge' }),
  T(3, 'priya', 58, 'The study behind “lemon water cures everything” had 11 people in it. Eleven. I have more people in my kitchen on a Sunday.', [9, 21, 84]),
  T(4, 'breaking', 63, 'BREAKING: the city is about to BAN bicycles. More soon.', [1893, 4410, 9870]),
  T(5, 'socks', 70, 'Your feet called. They want better socks.', [3, 1, 58], { ad: 1, art: 'socks' }),
  T(6, 'jonas', 77, 'Council meeting, the short version: the library stays open, the parking lot becomes a park, and the coffee was terrible.', [6, 9, 37]),
  T(7, 'ned', 85, 'Does anybody know a good bike repair shop near the harbor?', [1, 0, 2]),
  T(8, 'aiko', 96, 'Day 212 of the cell test. Still at 94 percent. Boring is good.', [4, 3, 19], { art: 'chart' }),
  T(9, 'poet', 120, '10 lessons my grandfather taught me about leadership. Number 7 made me cry.', [612, 3120, 22400]),
  T(10, 'mira', 131, 'Homework for tonight: drop a grape and a melon from the same height. Bring a towel.', [14, 18, 112]),
  T(11, 'kai', 150, 'Good morning to everyone except the gull that took my sandwich.', [5, 2, 23]),
  T(12, 'lena', 171, 'We removed 4,000 lines of code today and nobody noticed. Best release so far.', [8, 11, 64]),
  T(13, 'omar', 190, 'The storm turns north tonight. You can bring in the laundry slowly.', [2, 6, 31], { art: 'storm' }),
  T(14, 'greta', 214, 'The budget has 212 pages. I read it. The interesting part is on page 187.', [11, 17, 45]),
  T(15, 'miracle', 240, 'Doctors HATE this phone charger.', [310, 900, 5120]),
  T(16, 'kai', 262, 'The gull is back. It brought a friend.', [3, 1, 41]),
  T(17, 'aiko', 288, 'Two kingfishers before breakfast. The batteries can wait.', [1, 0, 27]),
  T(18, 'jonas', 310, 'The second bridge story is real. I went to see it with Tomas. Wet shoes, good day.', [7, 12, 49]),
]
// who says it, about whom, 1 or -1, why
export const trust = [
  ['mira', 'priya', 1, 'Checks the source before she posts.'], ['mira', 'aiko', 1, ''], ['mira', 'breaking', 1, ''], ['mira', 'miracle', -1, 'Sells hope, not batteries.'],
  ['jonas', 'tomas', 1, 'Walked the river with him. He knows his maps.'], ['jonas', 'mira', 1, ''], ['jonas', 'breaking', -1, 'Wrote about a meeting that never took place.'], ['jonas', 'greta', 1, 'Reads every page.'],
  ['aiko', 'lena', 1, 'Careful with other people’s data.'], ['aiko', 'priya', 1, ''], ['aiko', 'miracle', -1, 'No data, no lab, no name.'], ['aiko', 'jonas', 1, ''],
  ['priya', 'omar', 1, 'His forecasts are honest about what he does not know.'], ['priya', 'mira', 1, ''], ['lena', 'poet', -1, 'The same text under three other names.'], ['lena', 'aiko', 1, ''], ['tomas', 'kai', 1, 'Good eyes on the harbor.'], ['tomas', 'jonas', 1, ''], ['greta', 'tomas', 1, ''],
]
// who, post number, points, label, note
export const ratings = [
  ['mira', 1, 20, 'misleading', 'The photo is an ordinary power bank.'], ['aiko', 1, 0, 'spam', 'Nine seconds would melt the cable.'],
  ['jonas', 2, 100, 'insightful', 'I saw the stones myself.'], ['mira', 3, 100, 'insightful', ''], ['aiko', 3, 80, 'genuine', ''], ['jonas', 4, 20, 'misleading', 'I was at the meeting. Nobody said this.'],
  ['mira', 6, 80, 'genuine', ''], ['mira', 8, 100, 'insightful', 'This is what a real test looks like.'], ['lena', 9, 40, 'ai-slop', ''], ['aiko', 10, 80, 'funny', ''], ['priya', 13, 80, 'genuine', ''], ['tomas', 11, 60, 'funny', ''], ['jonas', 14, 100, 'insightful', ''], ['aiko', 12, 60, 'funny', ''],
]
export const inBio = ['mira', 'jonas', 'aiko', 'priya', 'lena', 'omar'] // Their X bio names their key.
