import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { photographs, type Photograph, type View } from './gallery'
import { scienceObjects } from './science'
import { archiveUrl } from './atlas-projects'
import { StarlessComparison, starlessComparisons } from './StarlessComparison'

type Open = (photo: Photograph, index?: number) => void

function PrintImage({view,alt,large}:{view:View;alt:string;large:boolean}) {
  const image = useRef<HTMLImageElement>(null)
  const [near,setNear] = useState(() => !('IntersectionObserver' in window))
  useEffect(() => {
    if (near || !image.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); observer.disconnect() }
    }, {rootMargin:'540px 0px'})
    observer.observe(image.current)
    return () => observer.disconnect()
  }, [near])
  // Reserve the exact aspect ratio even while the next row is still off screen.
  return <img ref={image} width={view.width} height={view.height} alt={alt}
    src={near ? view.thumb : undefined} decoding="async" fetchPriority="low"
    srcSet={near && large ? `${view.thumb} 900w, ${view.src} ${Math.min(view.width,2600)}w` : undefined}
    sizes={large ? '(max-width: 600px) min(90vw, 300px), 54vw' : undefined}/>
}

export function duration(hours?: number | null) {
  if (!hours) return ''
  const minutes = Math.round(hours * 60)
  return [minutes >= 60 && Math.floor(minutes / 60) + ' h', minutes % 60 && minutes % 60 + ' min'].filter(Boolean).join(' ')
}

const find = (id: string) => photographs.find(p => p.id === id)!
const sequence = ['shark', 'rosette', 'm51', 'heart-soul', 'horsehead', 'witch-head', 'orion-sword-and-belt'].map(find)
const sharkSet = [1200, 1800, 2600].map(n => `/december/reel/shark-${n}.webp ${n}w`).join(', ')
const coverSizes = '(max-width: 790px) 150vw, (max-aspect-ratio: 8/5) 160vh, 100vw'
const formatIndex = (i: number) => String(i + 1).padStart(2, '0')

export function Arrow({ direction = 'out' }: { direction?: 'out' | 'back' | 'next' | 'down' }) {
  return <svg className={'sky-arrow to-' + direction} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M3 12h17M13 5l7 7-7 7" />
  </svg>
}

export function Masthead({ gallery, share, label }: { gallery: boolean; share: () => void; label: string }) {
  const [menu, setMenu] = useState(false)
  const head = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!menu) return
    const dismiss = (e: Event) => { if (!head.current?.contains(e.target as Node)) setMenu(false) }
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenu(false); toggle.current?.focus() } }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [menu])
  const home = gallery ? '/' : ''
  return <header className="sky-header" ref={head} data-open={menu}>
    <a className="sky-brand" href="/" aria-label="One More Photon home">
      <svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19" fill="none" stroke="currentColor" strokeWidth="2.3" strokeDasharray="89.5 30" /><circle cx="22" cy="22" r="3.6" fill="white" /></svg>
      <span>One More Photon<small>Photography by Dr. Aous Abdo</small></span>
    </a>
    <nav aria-label="Primary">
      <a href={home + '#latest'}>Latest</a>
      <a href={home + '#starless'}>Starless</a>
      <a href="/blog/">Field notes</a>
      <a href={home + '#science'}>Science</a>
      <a href="/about/">About</a>
    </nav>
    <div className="sky-actions">
      <a className="sky-gallery-link" href={gallery ? '/' : '/gallery/'}>{gallery ? 'Home' : 'Gallery'} <Arrow /></a>
      <button ref={toggle} className="sky-toggle" aria-expanded={menu} aria-controls="sky-menu" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu(!menu)}>
        <span/><span/>
      </button>
    </div>
    <div className="sky-menu" id="sky-menu" hidden={!menu} onClick={e => { if ((e.target as Element).closest('a')) setMenu(false) }}>
      <div className="sky-mobile-links"><a href={home + '#latest'}>Latest photographs</a><a href="/gallery/">Gallery</a><a href={home + '#starless'}>Starless</a><a href="/blog/">Field notes</a><a href="/about/">About</a></div>
      <a href={home + '#films'}>Sun &amp; Moon films</a><a className="menu-science" href={home + '#science'}>Science</a>
      <a href="/scope-and-sky/">Scope &amp; Sky</a><a href="/wallpapers/">Wallpapers</a>
      <a href="/dedicate/">Dedicate a photograph</a><a href="/christmas/">Christmas cards</a>
      <a href="/work/">Other projects</a>
      <button onClick={share} aria-live="polite">{label}</button>
    </div>
  </header>
}

export function Exhibition({ open }: { open: Open }) {
  const [current, setCurrent] = useState(0)
  const [cover, setCover] = useState(0)
  const touch = useRef<{x:number; y:number} | null>(null)
  const move = (by: number) => setCurrent(n => (n + by + sequence.length) % sequence.length)
  const photo = sequence[cover]
  const view = photo.views[0]
  const rig = view.rig.replace('Celestron C11', 'C11').replace('William Optics ', '')
  // Keep the current photograph in place until its replacement is decoded.
  useEffect(() => {
    if (cover === current) return
    let live = true
    const next = new Image()
    if (current === 0) {
      next.sizes = coverSizes
      next.srcset = sharkSet
    }
    next.src = sequence[current].views[0].src
    next.decode().then(() => { if (live) setCover(current) }).catch(() => { if (live) setCurrent(cover) })
    return () => { live = false }
  }, [cover, current])

  return <section className="exhibit" aria-label="Featured photographs" aria-roledescription="carousel" data-photo={photo.id}
    onKeyDown={e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        move(e.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
    <button className="exhibit-image" onClick={() => open(photo)} aria-label={`Open ${photo.title} · ${view.rig}`}
      onTouchStart={e => {
        const t = e.touches[0]
        touch.current = e.touches.length === 1 ? {x:t.clientX, y:t.clientY} : null
      }}
      onTouchEnd={e => {
        const from = touch.current
        if (!from) return
        touch.current = null
        const dx = e.changedTouches[0].clientX - from.x
        const dy = e.changedTouches[0].clientY - from.y
        if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1)
      }}>
      <img key={view.id} src={view.src} srcSet={cover === 0 ? sharkSet : undefined} sizes={coverSizes}
        width={view.width} height={view.height} alt={photo.alt} fetchPriority="high"/>
    </button>
    <div className="exhibit-shade" />
    <div className="exhibit-bottom">
      <div key={photo.id} className="exhibit-copy">
        <div className="sky-kicker"><span/>{photo.id === 'orion-sword-and-belt' ? 'M42 · B33' : photo.catalog} <i/> {scienceObjects[photo.id].where}</div>
        <h1><button onClick={() => open(photo)}>{photo.title} <Arrow /></button></h1>
        <p>{rig} <i/> {duration(view.hours)} exposure</p>
      </div>
      <div className="exhibit-reel">
        <div className="reel-line">
          <p aria-live="polite" aria-atomic="true"><span className="sky-sr">{photo.title} · </span>{formatIndex(cover)} <span>/ {formatIndex(sequence.length - 1)}</span></p>
          <div className="reel-track" style={{'--position':(cover + 1) / sequence.length} as CSSProperties}><div/></div>
          <button aria-label="Previous highlight" onClick={() => move(-1)}><Arrow direction="back"/></button>
          <button aria-label="Next highlight" onClick={() => move(1)}><Arrow direction="next"/></button>
        </div>
        <div className="reel-frames" role="group" aria-label="Select a highlight">
          {sequence.map((p, i) => <button key={p.id} onClick={() => setCurrent(i)}
            aria-pressed={current === i} aria-label={'Preview ' + p.title} title={p.title}>
            <img src={`/december/reel/${p.views[0].id}.webp`} alt="" fetchPriority="low"/>
          </button>)}
        </div>
      </div>
    </div>
  </section>
}

const latest = [
  'heart-soul','rosette','m51','witch-head','thors-helmet','rho-ophiuchi','m81',
  'orion-sword-and-belt','flaming-star','triangulum','veil','comet-r3','crab','horsehead',
].map(find)

export function Print({ photo, index, open, large = false }: {photo:Photograph;index:number;open:Open;large?:boolean}) {
  const view = photo.views[index]
  const rig = view.rig.replace('William Optics ', '').replace('Celestron C11', 'C11').replace(' + HyperStar', ' HyperStar')
  const meta = [rig === 'Not recorded' ? '' : rig, duration(view.hours)].filter(Boolean).join(' · ')
  return <article className="sky-print" data-frame={photo.id}>
    <button onClick={() => open(photo,index)} aria-label={`Open ${photo.title}, ${view.rig}`}>
      <span className="sky-mat">
        <PrintImage view={view} alt={photo.alt} large={large}/>
        <span className="sky-open"><Arrow /></span>
      </span>
      <span className="print-caption">
        <span><strong>{photo.title}</strong><small>{meta || photo.catalog}</small></span>
        <span className="print-count">{photo.views.length > 1 ? photo.views.length + ' views' : null} <Arrow /></span>
      </span>
    </button>
  </article>
}

export function Latest({ open }: {open:Open}) {
  return <section className="latest" id="latest" aria-labelledby="latest-heading">
    <header className="sky-heading">
      <div><p className="sky-kicker">December 2026</p><h2 id="latest-heading">Latest photographs</h2></div>
      <a className="sky-link" href="/gallery/?edition=december">All of December <Arrow/></a>
    </header>
    <div className="latest-grid">
      {latest.map((photo,i) => <Print key={photo.id} photo={photo} index={0} open={open} large={[0,6,7,13].includes(i)} />)}
    </div>
    <div className="sky-continue">
      <a className="sky-link" href="/gallery/">Explore the gallery <Arrow direction="next"/></a>
      <span>{photographs.length} subjects · {photographs.reduce((n, p) => n + p.views.length, 0)} views</span>
    </div>
  </section>
}

export function Starless() {
  return <section className="starless-section" id="starless" aria-labelledby="starless-heading">
    <header className="sky-heading">
      <div><p className="sky-kicker">William Optics FLT 120</p><h2 id="starless-heading">The sky without stars</h2></div>
      <p><span className="starless-hover-hint">Hover over an image or choose </span><span className="starless-touch-hint">Choose </span>Starless to reveal the dust and gas.</p>
    </header>
    <div className="starless-grid">{starlessComparisons.map(frame => <StarlessComparison key={frame.slug} frame={frame} />)}</div>
  </section>
}

const notes = [
  ['In the field', 'I came for the stars. I found Sunny.', '/blog/i-came-for-the-stars-i-found-sunny/', '/stories/sunny/c11.jpg'],
  ['A measurement', 'The speed of light in a star cluster', '/blog/the-speed-of-light-in-a-star-cluster/', '/stories/measure/light/sky-900.webp'],
  ['Behind the photograph', 'Two nights at Homeport Inn', '/blog/two-nights-at-homeport-inn/', '/stories/homeport-inn/11_tree_milkyway.jpg'],
]

export function FieldNotes() {
  return <section className="sky-notes" id="notes" aria-labelledby="notes-heading">
    <header className="sky-heading">
      <div><p className="sky-kicker">From the observing log</p><h2 id="notes-heading">Field notes</h2></div>
      <a className="sky-link" href="/blog/">All stories <Arrow/></a>
    </header>
    <div>{notes.map(([category,title,path,image]) => <a key={path} href={path}>
      <img src={image} alt="" loading="lazy" />
      <small>{category}</small>
      <strong>{title} <Arrow/></strong>
    </a>)}</div>
  </section>
}

export function Closing({ share, label }: { share:()=>void; label:string }) {
  return <>
    <section className="sky-closing" id="about">
      <div>
        <p className="sky-kicker">Dr. Aous Abdo</p>
        <h2>It started in Amman.</h2>
        <p>As a kid, I borrowed a Russian monocular from my cousin to see what was out there. Then my uncle Mazen Qaisi brought home a Newtonian telescope. I was hooked.</p>
        <a className="sky-link" href="/about/">My story <Arrow/></a>
      </div>
      <nav id="universe" aria-label="More from One More Photon">
        <a href="/scope-and-sky/">Scope &amp; Sky <Arrow/></a>
        <a href="/dedicate/">Dedicate a photograph <Arrow/></a>
        <a href="/wallpapers/" id="wallpapers">Download wallpapers <Arrow/></a>
        <a href={archiveUrl} target="_blank" rel="noreferrer">Google Photos archive <Arrow/></a>
        <a href="/work/">More of my work <Arrow/></a>
      </nav>
    </section>
    <footer className="sky-footer"><span>© Dr. Aous Abdo</span><button onClick={share} aria-live="polite">{label}</button><a href="#top">Back to top ↑</a></footer>
  </>
}
