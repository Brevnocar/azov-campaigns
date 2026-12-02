import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const specs = [
  { file: 'golovin-portrait.jpg', out: 'golovin-portrait', widths: [700, 1082] },
  { file: 'sheremetev-portrait.jpg', out: 'sheremetev-portrait', widths: [700, 1022] },
  { file: 'apraksin-portrait.jpg', out: 'apraksin-portrait', widths: [627] },
  { file: 'mazepa-portrait.jpg', out: 'mazepa-portrait', widths: [708] },
]
for (const spec of specs) {
  const input = path.join('scripts/raw', spec.file)
  for (const w of spec.widths) {
    const out = path.join('public/images', `${spec.out}-${w}.webp`)
    await sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 84, effort: 5 }).toFile(out)
    console.log('OK', out)
  }
}
