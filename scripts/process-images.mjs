import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const raw = path.resolve('scripts/raw')
const outDir = path.resolve('public/images')
fs.mkdirSync(outDir, { recursive: true })

const specs = [
  { file: 'peter-i-kneller.jpg', out: 'peter-i-kneller', widths: [900, 1600] },
  { file: 'capture-of-azov-schoonebeek.jpg', out: 'capture-of-azov', widths: [900, 1400, 2200], cropBottom: 0.075 },
  { file: 'azov-schoonebeek-1699.jpg', out: 'azov-schoonebeek-1699', widths: [900, 1600] },
  { file: 'plan-azov-1695-1696.jpg', out: 'plan-azov-1695-1696', widths: [700, 1100, 1800] },
  { file: 'montalegre-capture-azov-1696.jpg', out: 'montalegre-capture-azov-1696', widths: [900, 1600] },
  { file: 'sytin-azov-fleet.jpg', out: 'sytin-azov-fleet', widths: [700, 1200] },
  { file: 'krekshin-capture-azov.jpg', out: 'krekshin-capture-azov', widths: [800, 1200] },
  { file: 'ship-krepost.jpg', out: 'ship-krepost', widths: [700, 1200] },
  { file: 'galley-principium.jpg', out: 'galley-principium', widths: [500] },
  { file: 'azov-fleet-korb-1700.png', out: 'azov-fleet-korb-1700', widths: [900] },
  { file: 'map-south-russia-mengden-1699.jpg', out: 'map-south-russia-mengden-1699', widths: [1000, 1600] },
  { file: 'map-ukraine-brius-1696.jpg', out: 'map-ukraine-brius-1696', widths: [800, 1200] },
  { file: 'lefort-portrait.jpg', out: 'lefort-portrait', widths: [700, 1000] },
  { file: 'shein-portrait.png', out: 'shein-portrait', widths: [700, 1000] },
  { file: 'gordon-portrait.jpg', out: 'gordon-portrait', widths: [501] },
  { file: 'voronezh-1700.jpg', out: 'voronezh-1700', widths: [1000, 1600] },
  { file: 'azov-fortress-wall.jpg', out: 'azov-fortress-wall', widths: [1000, 1600] },
  { file: 'azov-alexeyevsky-gate.jpg', out: 'azov-alexeyevsky-gate', widths: [800, 1200] },
  { file: 'medal-capture-azov-1696.jpg', out: 'medal-capture-azov-1696', widths: [900, 1400] },
  { file: 'mitrophan-voronezh-fleet.jpg', out: 'mitrophan-voronezh-fleet', widths: [528] },
  { file: 'sophia-alekseyevna.jpg', out: 'sophia-alekseyevna', widths: [700, 1000] },
  { file: 'golitsyn-portrait.jpg', out: 'golitsyn-portrait', widths: [455] },
  { file: 'ker-porter-capture-azov-1696.png', out: 'ker-porter-capture-azov-1696', widths: [500] },
]

for (const spec of specs) {
  const input = path.join(raw, spec.file)
  if (!fs.existsSync(input)) { console.log('MISSING', spec.file); continue }
  let pipeline = sharp(input).rotate()
  const meta = await pipeline.metadata()
  if (spec.cropBottom) {
    const h = Math.round(meta.height * (1 - spec.cropBottom))
    pipeline = pipeline.extract({ left: 0, top: 0, width: meta.width, height: h })
  }
  for (const w of spec.widths) {
    const out = path.join(outDir, `${spec.out}-${w}.webp`)
    await pipeline.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality: 84, effort: 5 }).toFile(out)
    const s = fs.statSync(out).size
    console.log('OK', path.basename(out), (s / 1024).toFixed(0) + ' KB')
  }
}
