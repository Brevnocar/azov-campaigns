import fs from 'node:fs'
import path from 'node:path'

const items = [
  { title: 'File:Портрет графа Федора Алексеевича Головина. грав.Шенк Петер 1706.jpg', out: 'golovin-portrait.jpg', width: 1082 },
  { title: 'File:Boris Petrovich Sheremetev - parsuna.jpg', out: 'sheremetev-portrait.jpg', width: 1022 },
  { title: 'File:Portrait of Count Fyodor Matveyevich Apraksin.jpg', out: 'apraksin-portrait.jpg', width: 627 },
  { title: 'File:Hetman Ivan Mazepa 1690.jpg', out: 'mazepa-portrait.jpg', width: 708 },
]
const UA = 'AzovCampaignsSchoolProject/1.0 (educational, local use)'
const outDir = path.resolve('scripts/raw')
for (const item of items) {
  const u = new URL('https://commons.wikimedia.org/w/api.php')
  u.searchParams.set('action', 'query')
  u.searchParams.set('titles', item.title)
  u.searchParams.set('prop', 'imageinfo')
  u.searchParams.set('iiprop', 'url')
  u.searchParams.set('iiurlwidth', String(item.width))
  u.searchParams.set('format', 'json')
  const j = await (await fetch(u, { headers: { 'User-Agent': UA } })).json()
  const p = Object.values(j.query.pages)[0]
  const src = p.imageinfo?.[0]?.thumburl || p.imageinfo?.[0]?.url
  if (!src) { console.log('NO', item.title); continue }
  const res = await fetch(src, { headers: { 'User-Agent': UA } })
  const buf = Buffer.from(await res.arrayBuffer())
  fs.writeFileSync(path.join(outDir, item.out), buf)
  console.log('OK', item.out, (buf.length / 1024).toFixed(0) + ' KB')
  await new Promise((r) => setTimeout(r, 1200))
}
