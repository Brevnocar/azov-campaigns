import fs from 'node:fs'

const titles = ['Азовские походы Петра I', 'Азов', 'Взятие Азова (1696)']
for (const t of titles) {
  const u = 'https://ru.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&titles=' + encodeURIComponent(t)
  const r = await fetch(u, { headers: { 'User-Agent': 'AzovSchool/1.0' } })
  const j = await r.json()
  const p = Object.values(j.query.pages)[0]
  const name = t.replace(/[^а-яa-z0-9]+/gi, '-').toLowerCase()
  fs.writeFileSync(`scripts/wiki-${name}.txt`, p.extract || '')
  console.log(t, (p.extract || '').length)
}
