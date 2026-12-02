import fs from 'node:fs'
import path from 'node:path'

const API = 'https://commons.wikimedia.org/w/api.php'
const UA = 'AzovCampaignsSchoolProject/1.0 (educational, local use; contact: student project)'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const items = [
  { title: 'File:Peter I by Kneller.jpg', out: 'peter-i-kneller.jpg', width: 1500 },
  { title: 'File:Capture of Azov.jpg', out: 'capture-of-azov-schoonebeek.jpg', width: 2600 },
  { title: 'File:Azov.jpg', out: 'azov-schoonebeek-1699.jpg', width: 1600 },
  { title: 'File:План осады и покорения Азова русской армией в 1695 и 1696 гг.jpg', out: 'plan-azov-1695-1696.jpg', width: 1800 },
  { title: 'File:Взятие крепости Азов (в 1696). Грав.Монталегре, кон.XVIIв. ГИ e1t.jpg', out: 'montalegre-capture-azov-1696.jpg', width: 1600 },
  { title: 'File:Иллюстрация к статье «Азовские походы Петра I». Военная энциклопедия Сытина. Том 1 (СПб., 1911—1915).jpg', out: 'sytin-azov-campaigns.jpg', width: 1800 },
  { title: 'File:Иллюстрация к статье «Азовский флот» № 1. Военная энциклопедия Сытина. Том 1 (СПб., 1911—1915).jpg', out: 'sytin-azov-fleet.jpg', width: 1600 },
  { title: 'File:History of Peter I (Krekshin) - Capture of Azov.jpg', out: 'krekshin-capture-azov.jpg', width: 1400 },
  { title: 'File:Корабль «Крепость».jpg', out: 'ship-krepost.jpg', width: 1500 },
  { title: 'File:Galera Principium 1696.jpg', out: 'galley-principium.jpg', width: 500 },
  { title: 'File:Azov Navy.png', out: 'azov-fleet-korb-1700.png', width: 900 },
  { title: 'File:Карта Юга России Георга фон Менгдена 1699 года.jpg', out: 'map-south-russia-mengden-1699.jpg', width: 1800 },
  { title: 'File:A map of Ukraine by Mengden and Brius, 1696.jpg', out: 'map-ukraine-brius-1696.jpg', width: 1400 },
  { title: 'File:Portrait of Franz Lefort.jpg', out: 'lefort-portrait.jpg', width: 1200 },
  { title: 'File:Aleksei Shein.png', out: 'shein-portrait.png', width: 1000 },
  { title: 'File:Patrick Gordon.jpg', out: 'gordon-portrait.jpg', width: 501 },
  { title: 'File:Voronezhold.jpg', out: 'voronezh-1700.jpg', width: 1600 },
  { title: 'File:Azov Fortress wall (1).jpg', out: 'azov-fortress-wall.jpg', width: 1800 },
  { title: 'File:Azov Alexeyevsky Gate 2.JPG', out: 'azov-alexeyevsky-gate.jpg', width: 1600 },
  { title: 'File:Capture of Azov 1696.png', out: 'ker-porter-capture-azov-1696.png', width: 500 },
  { title: 'File:Медаль на взятие Азова в 1696 г., аверс и реверс (грав.XIXв) ГИ e1ab.jpg', out: 'medal-capture-azov-1696.jpg', width: 1600 },
  { title: 'File:Bishop Mitrophan of Voronezh donating to Peter I for the Azov fleet construction on 1696.jpg', out: 'mitrophan-voronezh-fleet.jpg', width: 528 },
  { title: 'File:Sophia Alekseyevna (17th c., GIM) .jpg', out: 'sophia-alekseyevna.jpg', width: 1200 },
  { title: 'File:Golytsin GIM.jpg', out: 'golitsyn-portrait.jpg', width: 455 },
  { title: 'File:Peter I in 1697-98.jpg', out: 'peter-i-1697-engraving.jpg', width: 1010 },
]

const outDir = path.resolve('scripts/raw')
fs.mkdirSync(outDir, { recursive: true })

for (const item of items) {
  const url = new URL(API)
  url.searchParams.set('action', 'query')
  url.searchParams.set('titles', item.title)
  url.searchParams.set('prop', 'imageinfo')
  url.searchParams.set('iiprop', 'url|size')
  url.searchParams.set('iiurlwidth', String(item.width))
  url.searchParams.set('format', 'json')

  let data
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } })
    if (res.ok) { data = await res.json(); break }
    await sleep(3000 * (attempt + 1))
  }
  if (!data) { console.log('META FAIL', item.title); continue }
  const page = Object.values(data.query.pages)[0]
  if (!page.imageinfo) { console.log('NO IMAGE', item.title); continue }
  const ii = page.imageinfo[0]
  const src = ii.thumburl || ii.url
  try {
    const res = await fetch(src, { headers: { 'User-Agent': UA } })
    if (!res.ok) { console.log('DL FAIL', res.status, item.title); continue }
    const buf = Buffer.from(await res.arrayBuffer())
    fs.writeFileSync(path.join(outDir, item.out), buf)
    console.log('OK', item.out, `${(buf.length / 1024).toFixed(0)} KB`, `${ii.thumbwidth || ii.width}x${ii.thumbheight || ii.height}`)
  } catch (e) {
    console.log('ERR', item.out, e.message)
  }
  await sleep(1200)
}
