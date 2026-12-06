// Writes dist/client/sitemap.xml from every built page (each folder's index.html).
// Pages marked noindex are left out. Run after generate-static-routes.mjs.
import {readdir, readFile, writeFile} from 'node:fs/promises'
import path from 'node:path'

const site = 'https://onemorephoton.com'
const root = path.resolve('dist/client')

async function walk(dir) {
  const out = []
  for (const entry of await readdir(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...await walk(full))
    else if (entry.name === 'index.html') out.push(full)
  }
  return out
}

const urls = []
for (const file of await walk(root)) {
  const html = await readFile(file, 'utf8')
  if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) continue
  const rel = path.relative(root, path.dirname(file)).split(path.sep).join('/')
  urls.push(site + '/' + (rel ? rel + '/' : ''))
}
urls.sort((a, b) => a.length - b.length || a.localeCompare(b))
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`
await writeFile(path.join(root, 'sitemap.xml'), xml)
console.log(`Generated sitemap with ${urls.length} pages.`)
