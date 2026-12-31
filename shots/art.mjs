// Small drawings for faces, banners and pictures in posts.
const wrap = (s, w = 96, h = 96) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 4}" height="${h * 4}">${s}</svg>`
const logos = {
  bolt: (f) => `<path d="M54 14 26 54h18l-6 28 32-44H50z" fill="${f}"/>`,
  bang: (f) => `<rect x="42" y="18" width="12" height="40" rx="6" fill="${f}"/><circle cx="48" cy="73" r="7.5" fill="${f}"/>`,
  quote: (f) => `<path d="M24 60c0-18 6-28 20-32v9c-6 2-9 6-9 11h9v18H24zM52 60c0-18 6-28 20-32v9c-6 2-9 6-9 11h9v18H52z" fill="${f}"/>`,
  sock: (f) => `<path d="M38 18h22v32c0 4 2 7 6 10l8 7c6 6 2 15-7 15H54c-5 0-8-1-11-5L33 62c5-4 5-8 5-14z" fill="${f}"/><path d="M38 18h22v9H38z" fill="#fff" opacity=".7"/>`,
}
export function face(l) {
  if (l.logo) return wrap(`<rect width="96" height="96" fill="${l.bg}"/>${logos[l.logo](l.fg)}`)
  const h = l.hair, s = l.skin
  const back = { bun: `<circle cx="48" cy="17" r="10" fill="${h}"/>`, bob: `<path d="M24 44c0-18 10-28 24-28s24 10 24 28v18c0 3-48 3-48 0z" fill="${h}"/>`, long: `<path d="M22 44c0-19 11-29 26-29s26 10 26 29v32H22z" fill="${h}"/>`, curly: '' }[l.style] ?? ''
  const top = {
    short: `<path d="M28 42c-2-18 8-26 21-26 14 0 22 9 19 26-3-8-7-12-12-13-9 3-20 3-24 2-2 3-3 6-4 11z" fill="${h}"/>`,
    bun: `<path d="M28 43c-1-16 8-23 20-23s21 7 20 23c-3-9-10-14-20-14s-17 5-20 14z" fill="${h}"/>`,
    beard: `<path d="M28 42c-2-17 8-25 20-25s22 8 20 25c-3-8-7-11-11-12-8 2-17 2-21 1-4 2-6 5-8 11z" fill="${h}"/><path d="M28 46c0 20 8 28 20 28s20-8 20-28c-3 8-8 10-20 10s-17-2-20-10z" fill="${h}"/>`,
    bob: `<path d="M28 44c0-15 8-23 20-23s20 8 20 23c-6-9-13-12-17-13-6 6-16 9-23 13z" fill="${h}"/>`,
    long: `<path d="M27 46c0-17 9-25 21-25s21 8 21 25c-7-7-13-11-16-17-6 9-17 13-26 17z" fill="${h}"/>`,
    bald: `<path d="M27 47c-3-5-2-11 1-14-1 6 0 9 0 14zM69 47c3-5 2-11-1-14 1 6 0 9 0 14z" fill="${h}"/>`,
    curly: [[30, 34], [36, 25], [45, 20], [55, 20], [63, 26], [68, 35], [48, 27]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${h}"/>`).join(''),
  }[l.style] ?? ''
  const mouth = l.style === 'beard' ? `<path d="M41 57q7 6 14 0" fill="#fff"/>` : `<path d="M40 56q8 8 16 0" fill="none" stroke="#5a2a22" stroke-width="2.6" stroke-linecap="round"/>`
  return wrap(`<rect width="96" height="96" fill="${l.bg}"/>${back}<path d="M14 98c2-20 16-27 34-27s32 7 34 27z" fill="${l.shirt}"/><path d="M40 62h16v12c0 5-16 5-16 0z" fill="${s}" style="filter:brightness(.9)"/><ellipse cx="48" cy="45" rx="19.5" ry="22" fill="${s}"/>
    ${l.beard ? `<path d="M29 50c1 15 8 20 19 20s18-5 19-20c-4 5-9 5-19 5s-15 0-19-5z" fill="${l.beard}"/>` : ''}${top}<circle cx="40.5" cy="45" r="2.5" fill="#22160f"/><circle cx="55.5" cy="45" r="2.5" fill="#22160f"/>${mouth}
    ${l.glasses ? '<g fill="none" stroke="#22160f" stroke-width="2"><circle cx="40" cy="45" r="7.2"/><circle cx="56" cy="45" r="7.2"/><path d="M47.2 44q.8-1 1.6 0"/></g>' : ''}`)
}
export const banner = (l) => { const c = l.bg; return wrap(`<rect width="150" height="50" fill="${c}"/><g fill="none" stroke="#fff" stroke-opacity=".35">${[8, 16, 25, 35, 46, 58, 72, 88].map((r) => `<ellipse cx="112" cy="20" rx="${r * 1.25}" ry="${r}"/>`).join('')}${[7, 14, 22, 31].map((r) => `<ellipse cx="22" cy="48" rx="${r * 1.2}" ry="${r}"/>`).join('')}</g>`, 150, 50) }
export const art = {
  battery: wrap(`<rect width="160" height="80" fill="#0b1020"/><g stroke="#facc15" stroke-opacity=".5" stroke-width="1.4">${Array.from({ length: 24 }, (_, i) => `<path d="M80 40L${80 + 120 * Math.cos(i * 0.2618)} ${40 + 120 * Math.sin(i * 0.2618)}"/>`).join('')}</g><rect x="42" y="22" width="72" height="36" rx="7" fill="#101828" stroke="#facc15" stroke-width="3"/><rect x="116" y="32" width="6" height="16" rx="2" fill="#facc15"/><rect x="47" y="27" width="62" height="26" rx="4" fill="#facc15"/><path d="M82 25 66 43h11l-4 14 18-20H80z" fill="#0b1020"/>`, 160, 80),
  bridge: wrap(`<rect width="160" height="80" fill="#cfe6e4"/><circle cx="128" cy="18" r="9" fill="#fff3c9"/><path d="M0 40q30-14 62-6t98-8v54H0z" fill="#8fbf9f"/><path d="M0 52h160v28H0z" fill="#5c93a8"/><g fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.2"><path d="M4 62q8-3 16 0t16 0 16 0"/><path d="M70 70q8-3 16 0t16 0 16 0"/><path d="M104 60q8-3 16 0t16 0"/></g><path d="M10 47h44v7c-3-6-9-9-15-9s-12 3-14 9H10z" fill="#8a7a66"/><path d="M10 42h44v6H10z" fill="#a08f79"/><g fill="#7b6d5b"><rect x="70" y="55" width="13" height="8" rx="3"/><rect x="92" y="57" width="10" height="6" rx="3"/><rect x="112" y="54" width="14" height="9" rx="3"/><rect x="136" y="57" width="9" height="6" rx="3"/></g><path d="M70 50q32-20 76 0" fill="none" stroke="#17324d" stroke-width="1.6" stroke-dasharray="4 4"/>`, 160, 80),
  chart: wrap(`<rect width="160" height="80" fill="#f8fbfa"/><g stroke="#0d9488" stroke-opacity=".16">${[16, 28, 40, 52, 64].map((y) => `<path d="M16 ${y}h132"/>`).join('')}</g><path d="M16 18c20 1 40 2 60 3s50 2 72 3" fill="none" stroke="#0d9488" stroke-width="3" stroke-linecap="round"/><path d="M16 18c20 4 40 14 60 26s36 20 50 24" fill="none" stroke="#c2ccc9" stroke-width="2.4" stroke-dasharray="4 4" stroke-linecap="round"/><circle cx="148" cy="24" r="4" fill="#0d9488"/>`, 160, 80),
  storm: wrap(`<rect width="160" height="80" fill="#16324f"/><g fill="none" stroke="#bfe3f0" stroke-width="2.4" stroke-linecap="round"><path d="M80 40c6-4 12 2 8 8s-18 6-20-6 12-22 26-18 20 22 8 34-40 10-48-10"/><path d="M36 20q12-10 28-8M118 64q14-8 14-22"/></g><path d="M116 22l14-10M130 12l-2 8M130 12l-9 1" stroke="#facc15" stroke-width="2.4" stroke-linecap="round" fill="none"/>`, 160, 80),
  socks: wrap(`<rect width="160" height="80" fill="#fde2d3"/><g transform="translate(38 0)">${logos.sock('#b4532a').replaceAll('18h22', '12h22')}</g><g transform="translate(66 4)">${logos.sock('#0d9488').replaceAll('18h22', '12h22')}</g>`, 160, 80),
}
