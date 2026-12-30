// Who is trusted, seen from one person. The build and the browser both use this file.
// It is a small version of the walk in the extension: the nearest answer counts, and only
// people who are themselves trusted can answer.

export const GREEN = 75, RED = 25, MAX_DEGREE = 4

/** @returns {'trusted'|'mixed'|'distrusted'|'none'} */
export const verdict = (percent) => percent == null ? 'none' : percent >= GREEN ? 'trusted' : percent < RED ? 'distrusted' : 'mixed'

/**
 * @param {Record<string, number>} mine  what you say yourself: 1, 0 or -1
 * @param {{who: string, about: string, value: number, why?: string}[]} claims
 */
export function walk(mine, claims, max = MAX_DEGREE) {
  const result = {}
  const answer = (key, degree, says, own) => {
    const trust = says.filter((s) => s.value === 1).length, distrust = says.filter((s) => s.value === -1).length
    const percent = trust + distrust ? Math.round((100 * trust) / (trust + distrust)) : null
    result[key] = { degree, trust, distrust, percent, verdict: verdict(percent), own, says }
  }
  let ring = []
  for (const [key, value] of Object.entries(mine)) {
    if (value == null) continue
    answer(key, 1, value === 0 ? [] : [{ who: 'you', value }], value)
    if (value === 1) ring.push(key)
  }
  for (let degree = 2; degree <= max && ring.length; degree++) {
    const about = {}
    for (const claim of claims) if (ring.includes(claim.who) && !result[claim.about]) (about[claim.about] ??= []).push(claim)
    ring = []
    for (const [key, says] of Object.entries(about)) {
      answer(key, degree, says)
      if (result[key].verdict === 'trusted') ring.push(key)
    }
  }
  return result
}

/** The rating of a post: your own, else the average of the nearest people who rated it. */
export function rated(post, people, ratings, own) {
  if (own != null) return { score: own, degree: 1, own: true, says: [] }
  const from = ratings.filter((r) => r.post === post && people[r.who]?.verdict === 'trusted').map((r) => ({ ...r, degree: people[r.who].degree + 1 }))
  if (!from.length) return { score: null, says: [] }
  const degree = Math.min(...from.map((r) => r.degree)), says = from.filter((r) => r.degree === degree)
  return { score: says.reduce((sum, r) => sum + r.score, 0) / says.length, degree, says }
}

const NAMES = { trusted: 'Trusted', mixed: 'Mixed trust', distrusted: 'Distrusted' }
/** The words of the pill, as the extension writes them. */
export function pill(answer) {
  if (!answer) return ''
  if (answer.own === 1) return 'Trusted by you'
  if (answer.own === -1) return 'Distrusted by you'
  if (answer.own === 0) return 'Neutral by you'
  return NAMES[answer.verdict] ? `${NAMES[answer.verdict]} · ${answer.degree}°` : ''
}
export const stars = (score) => String(Math.round(score / 2) / 10)
