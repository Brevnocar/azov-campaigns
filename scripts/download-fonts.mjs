import fs from 'node:fs'
import path from 'node:path'

const css = fs.readFileSync('scripts/fonts.css', 'utf8')
const blocks = [...css.matchAll(/@font-face\s*\{([^}]+)\}/g)].map((m) => m[1])

const outDir = path.resolve('public/fonts')
fs.mkdirSync(outDir, { recursive: true })
const seen = new Map()

for (const block of blocks) {
  const get = (name) => {
    const m = block.match(new RegExp(`${name}:\\s*([^;]+);`))
    return m ? m[1].trim().replace(/^['"]|['"]$/g, '') : ''
  }
  const family = get('font-family')
  const style = get('font-style')
  const weight = get('font-weight')
  const range = get('unicode-range')
  const url = get('src').match(/url\(([^)]+)\)/)?.[1]
  if (!url) continue

  const subset = range.includes('U+0400') ? 'cyrillic' : range.includes('U+0100') ? 'latin-ext' : 'latin'
  // Keep only cyrillic and latin to limit size
  if (subset === 'latin-ext') continue
  const slug = family.toLowerCase().replace(/\s+/g, '-')
  const name = `${slug}-${style}-${weight}-${subset}.woff2`
  if (seen.has(name)) continue
  seen.set(name, true)

  const res = await fetch(url)
  if (!res.ok) { console.log('FAIL', url); continue }
  const buf = Buffer.from(await res.arrayBuffer())
  fs.writeFileSync(path.join(outDir, name), buf)
  console.log('OK', name, (buf.length / 1024).toFixed(1) + ' KB')
}
