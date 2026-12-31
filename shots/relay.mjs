// A small relay in memory, only on this computer. Speaks ws and wss.
import { createServer } from 'node:https'; import { createServer as plain } from 'node:http'; import { WebSocketServer } from 'ws'; import { readFileSync } from 'node:fs'
export const events = new Map(), subs = new Map()
const key = (e) => e.kind === 0 || (e.kind >= 10000 && e.kind < 20000) ? `${e.kind}:${e.pubkey}` : e.kind >= 30000 && e.kind < 40000 ? `${e.kind}:${e.pubkey}:${e.tags.find((t) => t[0] === 'd')?.[1] ?? ''}` : e.id
const fits = (e, f) => (!f.ids || f.ids.includes(e.id)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.kinds || f.kinds.includes(e.kind)) && (!f.since || e.created_at >= f.since) && (!f.until || e.created_at <= f.until) && Object.entries(f).every(([k, v]) => k[0] !== '#' || e.tags.some((t) => t[0] === k[1] && v.includes(t[1])))
export const put = (e) => { const k = key(e), old = events.get(k); if (old && old.created_at > e.created_at) return; events.set(k, e); for (const [ws, m] of subs) for (const [id, fs] of m) if (fs.some((f) => fits(e, f))) ws.send(JSON.stringify(['EVENT', id, e])) }
const on = (server) => new WebSocketServer({ server }).on('connection', (ws) => {
  subs.set(ws, new Map()); ws.on('close', () => subs.delete(ws))
  ws.on('message', (m) => { const [t, a, ...r] = JSON.parse(m)
    if (t === 'EVENT') { put(a); ws.send(JSON.stringify(['OK', a.id, true, ''])) }
    if (t === 'REQ') { subs.get(ws).set(a, r); const got = [...new Set(r.flatMap((f) => [...events.values()].filter((e) => fits(e, f)).sort((x, y) => y.created_at - x.created_at).slice(0, f.limit ?? 500)))]; for (const e of got) ws.send(JSON.stringify(['EVENT', a, e])); ws.send(JSON.stringify(['EOSE', a])) }
    if (t === 'CLOSE') subs.get(ws).delete(a) })
})
export const start = (tls, ws) => { const s = createServer({ key: readFileSync('out/key.pem'), cert: readFileSync('out/cert.pem') }).listen(tls, '127.0.0.1'), p = plain().listen(ws, '127.0.0.1'); on(s); on(p); return () => { s.close(); p.close() } }
