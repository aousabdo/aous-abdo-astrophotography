import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { photographs as atlas } from '../src/gallery.ts'

const root = new URL('..', import.meta.url).pathname
const outputRoot = path.join(root, 'dist/client')
const template = await readFile(path.join(outputRoot, 'index.html'), 'utf8')
const photographs = JSON.parse(await readFile(path.join(root, 'src/photos.json'), 'utf8'))

const siteUrl = 'https://onemorephoton.com'

const escapeHtml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')

function pageHtml({ title, description, pathname, image = `${siteUrl}/og-dr-aous-abdo.png`, type = 'website' }) {
  const canonical = `${siteUrl}${pathname}`
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeHtml(description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeHtml(title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeHtml(description)}" />`)
    .replace(/<meta property="og:type" content="[^"]*"\s*\/?>/, `<meta property="og:type" content="${type}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${image}" />`)

  html = html.replace('</head>', `    <meta name="twitter:title" content="${escapeHtml(title)}" />\n    <meta name="twitter:description" content="${escapeHtml(description)}" />\n    <meta name="twitter:image" content="${image}" />\n  </head>`)
  return html
}

async function emit(route, metadata) {
  const directory = path.join(outputRoot, route.replace(/^\//, ''))
  await mkdir(directory, { recursive: true })
  await writeFile(path.join(directory, 'index.html'), pageHtml(metadata))
}

await emit('gallery', {
  title: 'Gallery — One More Photon',
  description: 'Explore the December 2026 collection, dark and glowing nebulae, galaxies, star fields, and Sun and Moon videos by Dr. Aous Abdo.',
  pathname: '/gallery/',
  image: `${siteUrl}/december/frames/heart-soul.jpg`,
})

// Unfurl the selected telescope and framing, even for clients that don't run JS.
for (const photo of atlas) {
  for (const view of photo.views) {
    const route = `gallery/${photo.id}/${view.id}`
    await emit(route, {
      title: `${photo.title} · ${view.rig === 'Not recorded' ? photo.catalog : view.rig} — One More Photon`,
      description: `${photo.caption} ${view.label}. Photography by Dr. Aous Abdo.`,
      pathname: `/${route}/`,
      image: siteUrl + view.src,
      type: 'article',
    })
  }
}

await emit('wallpapers', {
  title: 'Wallpapers — One More Photon',
  description: 'Free astrophotography wallpapers by Dr. Aous Abdo. Preview desktop, laptop, phone, tablet and ultrawide compositions, then download clean, curated editions selected for each screen.',
  pathname: '/wallpapers/',
  image: `${siteUrl}/gallery/58849ae674.jpg`,
})

await emit('stories/seahorse', {
  title: 'A Blue Lantern. Two November Nights. — One More Photon',
  description: 'Behind the Seahorse photograph: two observing locations, the weather forecast, 63 exposures, and the correction of a glow that was not part of the nebula. Field notes by Dr. Aous Abdo.',
  pathname: '/stories/seahorse/',
  image: `${siteUrl}/stories/seahorse/after.webp`,
  type: 'article',
})

await emit('dedicate', {
  title: 'Dedicate a Photograph — One More Photon',
  description: 'A name, a few words, and a piece of the universe. Create a free personal astrophotography card with photographs by Dr. Aous Abdo. Download your card or share a dedication link.',
  pathname: '/dedicate/',
  image: `${siteUrl}/og-dr-aous-abdo.png`,
})

await emit('about', {
  title: 'About Dr. Aous Abdo — One More Photon',
  description: 'From a borrowed monocular in Amman to Los Alamos, Michigan State, NASA, and a lifelong return to the night sky.',
  pathname: '/about/',
  image: `${siteUrl}/astro/stellar-dust.jpg`,
})

await emit('work', {
  title: 'The Wider Orbit — One More Photon',
  description: 'Astronomy, revelation, scientific visualization, and signal work by Dr. Aous Abdo.',
  pathname: '/work/',
})

for (const photo of photographs) {
  await emit(`photographs/${photo.slug}`, {
    title: `${photo.title} — One More Photon`,
    description: photo.note,
    pathname: `/photographs/${photo.slug}/`,
    image: `${siteUrl}/${photo.src}`,
    type: 'article',
  })
}

await writeFile(path.join(outputRoot, '404.html'), pageHtml({
  title: 'No Signal — One More Photon',
  description: 'This light never arrived.',
  pathname: '/404.html',
}))

console.log(`Generated ${photographs.length + 7 + atlas.reduce((n,p) => n + p.views.length,0)} static routes.`)

await import('./generate-blog-routes.mjs')
