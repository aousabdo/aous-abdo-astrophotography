import {useEffect, useState} from 'react'
import {BlogHeader,BlogFooter} from '../BlogChrome'
import {PageKey} from './Parts'
import {base,num} from './Collection'
import entries from './collection.json'
import sizes from './sizes.json'
import {Sun} from './Sun'
import {Data} from './Data'
import {Clocks} from './Clocks'
import {Nova} from './Nova'
import {Eclipses} from './Eclipses'
import {Cluster} from './Cluster'
import '../blog.css'
import './measure.css'

const stories={sun:Sun,light:Clocks,nova:Nova,eclipse:Eclipses,cluster:Cluster}
const quick=['The mass of the Sun','The speed of light','A returning nova','Eight binaries','The age of a cluster']
export default function MeasurePage({id}:{id:string}){
  const idx=entries.findIndex(e=>e.id===id)
  const item=entries[idx], Story=stories[id as keyof typeof stories]
  const next=entries[(idx+1)%entries.length]
  const [w,h]=sizes[id as keyof typeof sizes].sky
  const [copied,setCopied]=useState(false)
  const [fallback,setFallback]=useState(false)
  const url='https://onemorephoton.com'+item.path
  useEffect(()=>{
    document.title=item.title+' — One More Photon'
    const target=document.getElementById(location.hash.slice(1))
    if(target) target.scrollIntoView({behavior:'instant'})
  },[item])
  async function copy(){
    try {await navigator.clipboard.writeText(url);setCopied(true);setFallback(false)}
    catch {setFallback(true)}
  }
  return <div className={'blog-root mm mm-'+id}>
    <a className="skip-link" href="#mm-main">Skip to the story</a>
    <BlogHeader article/>
    <main id="mm-main">
    <article>
      <header className="mm-hero">
        <img fetchPriority="high" src={base(id)+'sky-2000.webp'} srcSet={base(id)+'sky-900.webp 900w, '+base(id)+'sky-2000.webp 2000w'} sizes="100vw" alt={item.imageAlt} width={w} height={h}/>
        <div>
          <a className="mm-label" href="/blog/#measure-title">What the stack leaves out　/　{num(idx)} of 05</a>
          <h1>{item.first}<br/><em>{item.last}</em></h1>
          <p>{item.description}</p>
          <div className="mm-by"><a href="/about/">{item.author}</a><span>·</span><time dateTime={item.date}>28 December 2026</time></div>
          <a className="mm-action" href="#experiment">{item.action} <span aria-hidden="true">↓</span></a>
        </div>
      </header>
      <div className="mm-credit">
        <a href={base(id)+'sky-2000.webp'} target="_blank" rel="noreferrer">{item.caption} ↗</a>
        <a href="#sources">Notes &amp; sources ↓</a>
      </div>
      <div className="mm-body">
        <PageKey.Provider value={id}><Story/><Data/></PageKey.Provider>
        <div className="mm-end">
          <button type="button" onClick={copy} aria-live="polite">{copied?'Article link copied':'Copy article link'}</button>
          <a href="#mm-main">Back to top ↑</a>
        </div>
        {fallback&&<input className="mm-copy" aria-label="Article address" value={url} readOnly onFocus={e=>e.currentTarget.select()}/>}
      </div>
    </article>
    <nav className="mm-more" aria-label="More in this series">
      <a href={next.path} className="mm-next">
        <img src={base(next.id)+'sky-900.webp'} alt="" loading="lazy"/>
        <div><span className="mm-label">Read next / {next.tag}</span><h2>{next.title} ↗</h2></div>
      </a>
      <div><span className="mm-label">All five measurements</span>
        {entries.map((s,i)=><a key={s.id} href={s.path} aria-current={id===s.id?'page':undefined}><span>{num(i)}</span>{quick[i]}</a>)}
      </div>
    </nav>
    </main>
    <BlogFooter/>
  </div>
}
