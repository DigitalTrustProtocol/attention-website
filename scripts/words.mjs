// Fetches the words of the extension again. Usage: npm run words [path to en.json]
import { readFileSync, writeFileSync } from 'node:fs'
const from = process.argv[2] ?? 'https://raw.githubusercontent.com/DigitalTrustProtocol/BrowserExtension/main/public/locales/en.json'
const text = from.startsWith('http') ? await (await fetch(from)).text() : readFileSync(from, 'utf8')
JSON.parse(text)
writeFileSync(new URL('../src/_data/words.json', import.meta.url), text)
console.log('Now run: npm run check')
