import {type ReactNode,createContext,useContext} from 'react'
import { MathText } from '../Math'
import { base } from './Collection'
import sizes from './sizes.json'

export const PageKey=createContext('sun')
export function Section({id,no,title,children}:{id:string;no:string;title:string;children:ReactNode}){
  return <section id={id} className="mm-section">
    <span className="mm-label">{no}</span>
    <h2>{title}</h2>{children}
  </section>
}
export function Eq({tex}:{tex:string}) { return <div className="mm-formula"><MathText block tex={tex}/></div> }
export function Work({title,children}:{title:string;children:ReactNode}){
  return <details className="mm-math"><summary>{title}</summary><div>{children}</div></details>
}
export function Plate({n,alt,children}:{n:number;alt:string;children:ReactNode}){
  const id=useContext(PageKey)
  const url=base(id)+'plate-'+n+'.webp'
  const [w,h]=(sizes[id as keyof typeof sizes] as Record<string, number[]>)[String(n)]
  return <figure className="mm-plate"><a href={url} aria-label={'Open full-size figure. '+alt} target="_blank" rel="noreferrer">
    <img src={url} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
    </a><figcaption><a href={url} target="_blank" rel="noreferrer">Enlarge ↗</a><span>{children}</span></figcaption></figure>
}
export function Sources({links,children}:{links:string[][];children:ReactNode}){
  return <section id="sources" className="mm-section mm-sources">
    <p className="mm-label">Sources &amp; observing notes</p>
    <h2>On the record</h2>{children}
    <ol>{links.map(([url,title,note])=><li key={url}><a href={url} rel="noreferrer" target="_blank">{title} ↗</a><p>{note}</p></li>)}</ol>
  </section>
}
export function Result({children}:{children:ReactNode}){return <p className="mm-result">{children}</p>}

export const gaia=['https://www.cosmos.esa.int/web/gaia/dr3','ESA · Gaia Data Release 3','Astrometry and photometry from the ESA Gaia mission, processed by the Gaia Data Processing and Analysis Consortium.']
export const constants=['https://ssd.jpl.nasa.gov/astro_par.html','JPL · Astronomical parameters','The exact astronomical unit, the Julian year and the reference speed of light.']
