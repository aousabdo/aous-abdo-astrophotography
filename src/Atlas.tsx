import { DedicationLink } from './Dedications'
import { FullResolutionViewer, hasFullResolution } from './FullResolution'
import { useEffect, useMemo, useRef, useState } from 'react'
import { photographs, groups, type Photograph, type View } from './gallery'
import { Films, FilmPlayer } from './Films'
import { WallpaperLink } from './Wallpapers'
import { ScienceSummary, ScienceReader, ScienceStories } from './SciencePanel'
import { Masthead, Exhibition, Latest, Starless, FieldNotes, Closing, duration } from './Exhibition'
import { Gallery, galleryUrl, initialOptions, selectPhotographs, type Options } from './PhotoGallery'

const dateLabel = (date: string) => new Date(date + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
const groupName = (id: string) => groups.find(g => g.id === id)?.title || id
const isGallery = () => location.pathname.startsWith('/gallery') || ['#collections','#collection'].includes(location.hash) || ['q','edition','group','scope'].some(k => new URLSearchParams(location.search).has(k))

function Atlas() {
  // A direct share should fetch its photograph before we mount the grid behind it.
  const [deferGrid,setDeferGrid] = useState(() => location.pathname.startsWith('/gallery/') && location.pathname.split('/').length > 3 || new URLSearchParams(location.search).has('photo'))
  const [gallery,setGallery] = useState(isGallery)
  const [options,setOptions] = useState(initialOptions)
  const {visible,coverIndex} = useMemo(() => selectPhotographs(options),[options])
  const update = (patch:Partial<Options>) => {
    const next = {...options,...patch}
    window.history.replaceState({}, '', galleryUrl(next))
    setOptions(next)
  }
  const [active, setActive] = useState<Photograph | null>(null)
  const [viewIndex, setViewIndex] = useState(0)
  const [shareLabel, setShareLabel] = useState('Share collection ↗')
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [zoom, setZoom] = useState(false)
  const [exploring, setExploring] = useState(false)
  const [resolutionFocus, setResolutionFocus] = useState(false)
  const [watching, setWatching] = useState(false)
  const [science, setScience] = useState(false)
  const dialog = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const currentView: View | undefined = active?.views[viewIndex]
  const photoUrl = (photo?: Photograph | null, index = 0, video = false, explore = false, detail = false, sharing = false) => {
    const url = gallery ? galleryUrl(options) : new URL('/',location.origin)
    if (photo) {
      const view = photo.views[index]
      if (sharing) {
        url.pathname = `/gallery/${photo.id}/${view.id}/`
        url.search = ''
      } else {
        url.searchParams.set('photo', photo.id)
        url.searchParams.set('view', view.id)
      }
      const point = new URLSearchParams(location.search).get('point')
      if (detail && sharing && point) url.searchParams.set('point', point)
      if (detail || explore || video) url.searchParams.set('media', detail ? 'detail' : explore ? 'science' : 'video')
    } else if (!sharing) url.hash = location.hash
    return url.toString()
  }
  const openPhoto = (photo: Photograph, index = 0, video = false, explore = false, detail = false) => {
    opener.current = document.activeElement as HTMLElement
    setActive(photo); setViewIndex(index); setZoom(false); setWatching(video); setScience(explore); setExploring(detail); setResolutionFocus(detail)
    window.history.pushState({}, '', photoUrl(photo, index, video, explore, detail))
  }
  const closePhoto = () => { setDeferGrid(false); setActive(null); setExploring(false); setResolutionFocus(false); setZoom(false); setWatching(false); setScience(false); window.history.replaceState({}, '', photoUrl()); opener.current?.focus({preventScroll:true}) }
  const changeView = (index: number) => { dialog.current?.querySelector(".lightbox-main")?.scrollTo(0,0); setExploring(false); setResolutionFocus(false); setWatching(false); setScience(false); setViewIndex(index); setZoom(false); if (active) window.history.replaceState({}, '', photoUrl(active, index)) }
  const stepPhoto = (direction: number) => {
    dialog.current?.querySelector(".lightbox-main")?.scrollTo(0,0)
    if (!active) return
    const pool = visible.some(p => p.id === active.id) ? visible : photographs
    const next = pool[(pool.findIndex(p => p.id === active.id) + direction + pool.length) % pool.length]
    setActive(next); setExploring(false); setResolutionFocus(false); setViewIndex(coverIndex(next)); setZoom(false); setWatching(false); setScience(false); window.history.replaceState({}, '', photoUrl(next, coverIndex(next)))
  }
  useEffect(() => {
    const restore = () => {
      const params = new URLSearchParams(window.location.search)
      setGallery(isGallery()); setOptions(initialOptions())
      const aliases: Record<string, string> = { 'blue-hour': 'iris', 'lagoon': 'lagoon', 'crescent': 'crescent', 'spiral': 'm81', 'dark-river': 'elephant-trunk', 'dark-dust': 'elephant-trunk', 'cosmic-garden': 'bubble', 'stellar-dust': 'rho-ophiuchi', 'red-emission': 'eagle', 'lagoon-wide': 'lagoon-trifid', 'north-america': 'north-america', 'cyan-rift': 'north-america', 'silver-island': 'm82', 'starfield': 'starfield', 'veil': 'veil' }
      const route = window.location.pathname.match(/^\/gallery\/([^/]+)\/([^/]+)\/?$/)
      const id = route?.[1] || params.get('photo') || ''
      const photo = photographs.find(p => p.id === id) || photographs.find(p => p.id === aliases[id]) || null
      if (!photo) setDeferGrid(false)
      const view = route?.[2] || params.get('view')
      setActive(photo); setViewIndex(photo ? Math.max(0, photo.views.findIndex(v => v.id === view)) : 0); setZoom(false)
      setWatching(Boolean(photo && ['sun','moon'].includes(photo.id) && params.get('media') === 'video'))
      setScience(Boolean(photo && params.get('media') === 'science'))
      setExploring(Boolean(photo && params.get('media') === 'detail')); setResolutionFocus(Boolean(photo && params.get('media') === 'detail'))
      if (!photo && window.location.hash) requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }))
    }
    restore(); window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [])
  useEffect(() => {
    document.title = active ? `${active.title} · ${currentView?.rig === 'Not recorded' ? active.catalog : currentView?.rig} — One More Photon` :
      gallery ? 'Gallery — One More Photon' : 'One More Photon — Astrophotography by Dr. Aous Abdo'
  }, [active, currentView, gallery])
  useEffect(() => { setImageLoaded(Boolean(dialog.current?.querySelector<HTMLImageElement>('.zoom-image img')?.complete)); setImageError(false) }, [currentView?.src])
  useEffect(() => {
    document.body.classList.toggle('lightbox-open', Boolean(active))
    if (active) { document.querySelectorAll('video').forEach(v=>v.pause()); dialog.current?.focus() }
    return () => document.body.classList.remove('lightbox-open')
  }, [Boolean(active)])
  useEffect(() => {
    if (!active) return
    const keydown = (e: KeyboardEvent) => {
      const isSelect = ['SELECT','VIDEO','INPUT','TEXTAREA'].includes((e.target as HTMLElement).tagName) || Boolean((e.target as HTMLElement).closest('.science-reader'))
      if (e.key === 'Escape') { e.preventDefault(); if (resolutionFocus && exploring) setResolutionFocus(false); else if (exploring) exitFullResolution(); else if (zoom) setZoom(false); else closePhoto() }
      if (!isSelect && !exploring && e.key === 'ArrowRight') { e.preventDefault(); stepPhoto(1) }
      if (!isSelect && !exploring && e.key === 'ArrowLeft') { e.preventDefault(); stepPhoto(-1) }
      if (e.key === 'Tab') {
        const candidates = dialog.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), summary, select, video[controls], [tabindex="0"]')
        const elements = Array.from(candidates || []).filter(el => el.getClientRects().length > 0)
        if (!elements.length) return
        const first = elements[0], last = elements[elements.length - 1]
        if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', keydown); return () => window.removeEventListener('keydown', keydown)
  })
  const share = async (photo?: Photograph | null, index = 0) => {
    const url = photoUrl(photo, index, Boolean(photo && active?.id === photo.id && watching), Boolean(photo && active?.id === photo.id && science), Boolean(photo && active?.id === photo.id && exploring),true)
    try {
      if (navigator.share) await navigator.share({ title: photo ? `${photo.title} — Dr. Aous Abdo` : 'Dr. Aous Abdo — Astrophotography', url })
      else { await navigator.clipboard.writeText(url); setShareLabel('Link copied ✓'); window.setTimeout(() => setShareLabel('Share collection ↗'), 2200) }
    } catch (error) { if ((error as Error).name !== 'AbortError') { setShareLabel('Could not copy link'); window.setTimeout(() => setShareLabel('Share collection ↗'), 2200) } }
  }
  const enterFullResolution = () => {
    if (!active || !currentView || !hasFullResolution(currentView.id)) return
    setExploring(true); setResolutionFocus(true); setWatching(false); setScience(false); setZoom(false)
    window.history.replaceState({}, '', photoUrl(active, viewIndex, false, false, true))
  }
  const exitFullResolution = () => {
    setExploring(false); setResolutionFocus(false)
    window.history.replaceState({}, '', photoUrl(active, viewIndex))
    requestAnimationFrame(() => document.querySelector<HTMLElement>('.image-stage .fullres-launch')?.focus())
  }
  return <div className="site-shell atlas-site" id="top" data-gallery={gallery}>
    {!deferGrid && <>
    <a className="skip-link" href={gallery ? '#collection' : '#latest'}>Skip to photographs</a>
    <Masthead gallery={gallery} share={() => share()} label={shareLabel}/>
    <main>
      {gallery ? <Gallery options={options} update={update} visible={visible} coverIndex={coverIndex} open={openPhoto}/> : <>
        <Exhibition open={openPhoto}/>
        <Latest open={openPhoto}/>
        <Starless/>
        <FieldNotes/>
        <ScienceStories onOpen={photo => openPhoto(photo,0,false,true)}/>
        <Films/>
      </>}
    </main>
    <Closing label={shareLabel} share={() => share()}/>
    </>}
    {active && currentView && <div ref={dialog} tabIndex={-1} className={`lightbox ${exploring && resolutionFocus ? 'full-resolution-focus' : ''}`} role="dialog" aria-modal="true" aria-labelledby="photo-title">
      <div className="lightbox-bar"><div><span>{active.catalog}</span><h2 id="photo-title">{active.title}</h2></div><div><button onClick={() => share(active, viewIndex)}>{shareLabel.startsWith('Link') ? 'Link copied ✓' : shareLabel.startsWith('Could') ? shareLabel : 'Share view ↗'}</button><button className="close" onClick={closePhoto} aria-label="Close photograph">Close ×</button></div></div>
      <div className="lightbox-main">{science ? <ScienceReader key={active.id} photo={active}/> : watching ? <div className="viewer-film"><FilmPlayer key={active.id} subject={active.id} compact/></div> : exploring ? <div className="image-stage full-resolution-stage"><FullResolutionViewer key={currentView.id} viewId={currentView.id} title={active.title} preview={currentView.src} focused={resolutionFocus} onFocus={()=>setResolutionFocus(!resolutionFocus)} onExit={exitFullResolution}/></div> : <div className={`image-stage ${zoom ? 'zoomed' : ''}`}><button className="zoom-image" style={{aspectRatio:`${currentView.width}/${currentView.height}`}} onClick={() => hasFullResolution(currentView.id) ? enterFullResolution() : setZoom(!zoom)} aria-label={hasFullResolution(currentView.id) ? 'Explore photograph at full resolution' : zoom ? 'Fit photograph to screen' : 'Zoom into photograph'}><img key={currentView.src} className={imageLoaded ? 'loaded' : ''} src={currentView.src} fetchPriority="high" alt={active.alt} onLoad={() => setImageLoaded(true)} onError={() => {setImageError(true);setImageLoaded(true)}}/>{!imageLoaded && <span className="image-status">Gathering the light…</span>}{imageError && <span className="image-status">The image could not load. Try another view.</span>}</button>{hasFullResolution(currentView.id) ? <button className="fullres-launch" onClick={enterFullResolution}><span>Explore full resolution<small>{currentView.width.toLocaleString()} × {currentView.height.toLocaleString()} original pixels</small></span><b aria-hidden="true">↗</b></button> : <span className="zoom-hint">{zoom ? 'Click to fit frame' : 'Click to look closer'}</span>}</div>}
        <aside className="photo-details" key={active.id}>{['sun','moon'].includes(active.id) && <button className="watch-films" onClick={()=>{const next=!watching;setWatching(next);setScience(false);setExploring(false);setResolutionFocus(false);window.history.replaceState({}, '', photoUrl(active, viewIndex, next))}}>{watching?'Return to photograph ↗':'▶ Watch videos · 2'}</button>}<p className="section-number">{groupName(active.group)}</p>
          <div className="selected-rig"><strong>{currentView.rig === 'Not recorded' ? currentView.label : currentView.rig}</strong><span>{duration(currentView.hours)}</span></div>
          {active.views.length > 1 && <div className="alternate-views"><h3>Compare views <span>{active.views.length} views</span></h3><div className="view-options">{active.views.map((v, i) => <button key={v.id} className={i === viewIndex ? 'selected' : ''} aria-pressed={i === viewIndex} onClick={() => changeView(i)}><img src={v.thumb} alt="" loading="lazy"/><span><strong>{v.rig === "Not recorded" ? "Archive" : v.rig}</strong><small>{v.label}</small></span></button>)}</div></div>}
          {!science&&<p className="photo-description">{active.description}</p>}
          <ScienceSummary photo={active} view={currentView} expanded={science} onExplore={()=>{const next=!science;setScience(next);setWatching(false);setExploring(false);setResolutionFocus(false);setZoom(false);window.history.replaceState({},'',photoUrl(active,viewIndex,false,next));}}/><p className="science-eyebrow capture-heading">BEHIND THE IMAGE / CAPTURE NOTES</p><dl><div><dt>Telescope</dt><dd>{currentView.rig}</dd></div><div><dt>View</dt><dd>{currentView.label}</dd></div>{currentView.hours && <div><dt>Integration</dt><dd>{duration(currentView.hours)}</dd></div>}{currentView.integrationNote && <div><dt>Contributing data</dt><dd>{currentView.integrationNote}</dd></div>}{currentView.acquisition && <div><dt>Acquired</dt><dd>{currentView.acquisition}</dd></div>}<div><dt>{currentView.dateKind || 'Finished'}</dt><dd>{currentView.legacy ? 'Earlier collection' : dateLabel(currentView.date)}</dd></div><div><dt>Source size</dt><dd>{currentView.width.toLocaleString()} × {currentView.height.toLocaleString()} px</dd></div></dl>
          {active.id==='seahorse'&&<a className="download-link" href="/stories/seahorse/">Read the observing story ↗</a>}<DedicationLink photo={active.id} view={currentView.id}/><WallpaperLink photo={active.id} view={currentView.id}/><a className="download-link" href={currentView.src} download={`${active.id}-${currentView.id}.jpg`}>Download display image ↓</a>{currentView.astrobin && <a className="astrobin-link" href={currentView.astrobin} target="_blank" rel="noreferrer">View on AstroBin ↗</a>}
        </aside></div>
      <div className="lightbox-controls"><button onClick={() => stepPhoto(-1)} aria-label="Previous photograph">← <span>Previous</span></button><p>{(visible.some(p=>p.id===active.id) ? visible : photographs).findIndex(p=>p.id===active.id)+1} / {(visible.some(p=>p.id===active.id) ? visible : photographs).length} <span>· Arrow keys to explore · Esc to close</span></p><button onClick={() => stepPhoto(1)} aria-label="Next photograph"><span>Next</span> →</button></div>
    </div>}
  </div>
}
export default Atlas
