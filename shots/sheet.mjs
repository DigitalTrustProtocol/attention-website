// Several pictures side by side, to look at them. node sheet.mjs <name> <picture> <picture> ...
import sharp from 'sharp'
const [name, ...files] = process.argv.slice(2), h = 900, imgs = await Promise.all(files.map((f) => sharp(f).resize({ height: h, width: 1100, fit: 'inside' }).toBuffer({ resolveWithObject: true })))
let left = 0; const at = imgs.map(({ data, info }) => { const o = { input: data, left, top: 0 }; left += info.width + 16; return o })
await sharp({ create: { width: left, height: h, channels: 3, background: '#888' } }).composite(at).png().toFile(`look/${name}.png`)
