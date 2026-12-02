import fs from 'node:fs'

const API = 'https://commons.wikimedia.org/w/api.php'
const UA = 'AzovCampaignsSchoolProject/1.0 (educational, local use)'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function api(params) {
  const url = new URL(API)
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v)
  url.searchParams.set('format', 'json')
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } })
    if (res.ok) return res.json()
    if (res.status !== 429) throw new Error(`API ${res.status}`)
    await sleep(4000 * (attempt + 1))
  }
  throw new Error('API rate limit persisted')
}

let mode = process.argv[2]
const args = process.argv.slice(3)

if (mode === 'cat') {
  for (const q of args) {
    const data = await api({ action: 'query', list: 'categorymembers', cmtitle: q, cmtype: 'file', cmlimit: '100' })
    console.log('\n### ' + q)
    for (const item of data.query.categorymembers) console.log(item.title)
    await sleep(1500)
  }
}

if (mode === 'search') {
  for (const q of args) {
    const data = await api({ action: 'query', list: 'search', srnamespace: '6', srlimit: '20', srsearch: q })
    console.log('\n### ' + q)
    for (const item of data.query.search) console.log(item.title)
    await sleep(1500)
  }
}

if (mode === 'info-file') {
  const titles = JSON.parse(fs.readFileSync(args[0], 'utf8'))
  args.push(...titles)
  mode = 'info'
}

if (mode === 'info') {
  for (let i = 0; i < args.length; i += 20) {
    const chunk = args.slice(i, i + 20)
    const data = await api({
      action: 'query',
      titles: chunk.join('|'),
      prop: 'imageinfo',
      iiprop: 'url|size|extmetadata|mime',
      iiurlwidth: '2000',
    })
    for (const page of Object.values(data.query.pages)) {
      if (!page.imageinfo) { console.log('\n!! NO IMAGE: ' + page.title); continue }
      const ii = page.imageinfo[0]
      const m = ii.extmetadata || {}
      const clean = (s) => (s ? s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() : '')
      console.log('\n=== ' + page.title)
      console.log('size:', ii.width + 'x' + ii.height, '| mime:', ii.mime)
      console.log('thumb:', ii.thumburl)
      console.log('orig:', ii.url)
      console.log('artist:', clean(m.Artist?.value))
      console.log('date:', clean(m.DateTimeOriginal?.value))
      console.log('license:', clean(m.LicenseShortName?.value))
      console.log('object:', clean(m.ObjectName?.value))
      console.log('description:', clean(m.ImageDescription?.value).slice(0, 400))
      console.log('credit:', clean(m.Credit?.value).slice(0, 200))
    }
  }
}

if (mode === 'download') {
  // args: url|outpath ...
  const mapping = JSON.parse(fs.readFileSync(args[0], 'utf8'))
  for (const item of mapping) {
    const res = await fetch(item.url, { headers: { 'User-Agent': UA } })
    if (!res.ok) { console.log('FAIL', res.status, item.url); continue }
    const buf = Buffer.from(await res.arrayBuffer())
    fs.mkdirSync(item.out.split('/').slice(0, -1).join('/'), { recursive: true })
    fs.writeFileSync(item.out, buf)
    console.log('OK', item.out, (buf.length / 1024).toFixed(0) + ' KB')
  }
}
