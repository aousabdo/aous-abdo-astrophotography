import { groups, photographs, type Photograph, type View } from './gallery'
import { Arrow, Print } from './Exhibition'
import { scienceObjects } from './science'

const editions = [
  { id: 'december', title: 'December', prefix: '2026-12' },
  { id: 'november', title: 'November', prefix: '2026-11' },
]
export const instruments = ['C11','Origin','FLT 120','SQA85','SQA55','Apo103']
const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9α]/g, '')
const filters = [{id:'all', title:'All'}, ...editions, ...groups]
export const initialOptions = () => {
  const p = new URLSearchParams(location.search)
  return {
    filter: filters.find(f => f.id === (p.get('edition') || p.get('group')))?.id || 'all',
    query: p.get('q') || '',
    instrument: instruments.find(i => i === p.get('scope')) || '',
    sort: ['latest','title'].find(id => id === p.get('order')) || 'curated',
  }
}

export type Options = ReturnType<typeof initialOptions>

export function galleryUrl(options: Options) {
  const {filter,query,instrument,sort} = options
  const url = new URL('/gallery/', location.origin)
  if (filter !== 'all') url.searchParams.set(editions.some(e => e.id === filter) ? 'edition' : 'group', filter)
  if (query) url.searchParams.set('q', query)
  if (instrument) url.searchParams.set('scope', instrument)
  if (sort !== 'curated') url.searchParams.set('order',sort)
  return url
}

export function selectPhotographs(options:Options) {
  const { filter, instrument, query, sort } = options
  const prefix = editions.find(e => e.id === filter)?.prefix
  const terms = query.trim().split(/\s+/).map(normalize).filter(Boolean)
  const matches = (p:Photograph, v:View) => {
    if (prefix && !v.date.startsWith(prefix)) return false
    if (instrument && !normalize(v.rig).includes(normalize(instrument))) return false
    if (!terms.length) return true
    const text = normalize([p.title, p.catalog, p.caption, p.description, scienceObjects[p.id]?.where, ...p.tags.filter(t => !t.includes('_')), v.rig, v.label].join(' '))
    return terms.every(t => text.includes(t))
  }
  const covers = new Map<Photograph, number>()
  const result = photographs.filter(p => {
    if (filter !== 'all' && !prefix && p.group !== filter) return false
    const indexes = p.views.map((_, i) => i).filter(i => matches(p, p.views[i]))
    if (!indexes.length) return false
    if (sort === 'latest') indexes.sort((a,b) => p.views[b].date.localeCompare(p.views[a].date))
    covers.set(p, indexes[0])
    return true
  })
  const coverIndex = (p:Photograph) => covers.get(p) ?? 0
  if (sort === 'title') result.sort((a,b) => a.title.localeCompare(b.title))
  if (sort === 'latest') result.sort((a,b) => b.views[coverIndex(b)].date.localeCompare(a.views[coverIndex(a)].date))
  return { visible:result, coverIndex }
}

type GalleryProps = ReturnType<typeof selectPhotographs> & {
  options: Options
  update: (patch:Partial<Options>)=>void
  open: (p:Photograph,i?:number)=>void
}

export function Gallery({options,update,visible,coverIndex,open}:GalleryProps) {
  const {filter,query,instrument,sort} = options
  const reset = () => update({filter:'all',query:'',instrument:'',sort:'curated'})
  const curated = filter === 'all' && !query && !instrument && sort === 'curated'
  return <section id="collection" className="sky-gallery">
    <header className="sky-heading">
      <div><p className="sky-kicker">{photographs.length} subjects · {photographs.reduce((n,p)=>n+p.views.length,0)} views</p><h1>Photographs</h1></div>
      <a href="/#latest" className="sky-link">This month’s highlights <Arrow/></a>
    </header>
    <div className="sky-browser" id="collections">
      <div className="sky-filters" role="group" aria-label="Collections">
        {filters.map(f => <button key={f.id} onClick={()=>update({filter:f.id})} aria-pressed={filter===f.id}>{f.title}</button>)}
      </div>
      <div className="sky-tools">
        <label className="sky-search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <input type="search" aria-label="Search photographs" placeholder="Name, catalog number or constellation" value={query} onChange={e=>update({query:e.target.value})}/>
        </label>
        <select aria-label="Telescope" value={instrument} onChange={e=>update({instrument:e.target.value})}>
          <option value="">All telescopes</option>
          {instruments.map(i=><option key={i}>{i}</option>)}
        </select>
        <select aria-label="Sort photographs" value={sort} onChange={e=>update({sort:e.target.value})}>
          <option value="curated">Curated</option><option value="latest">Newest first</option><option value="title">A–Z</option>
        </select>
        <p role="status">{visible.length} {visible.length===1?'subject':'subjects'}</p>
        {!curated && <button onClick={reset}>Reset ×</button>}
      </div>
    </div>
    <div className="sky-grid">{visible.map(photo=><Print key={photo.id} photo={photo} index={coverIndex(photo)} open={open}/>)}</div>
    {!visible.length && <div className="sky-empty"><p>No photographs match these filters.</p><button className="sky-link" onClick={reset}>Clear filters <Arrow/></button></div>}
    {visible.length>6 && <a className="sky-link sky-up" href="#collection">Back to gallery ↑</a>}
  </section>
}
