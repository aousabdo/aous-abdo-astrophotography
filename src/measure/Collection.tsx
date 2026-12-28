import {useEffect} from 'react'
import entries from './collection.json'
import sizes from './sizes.json'
import './collection.css'

export const base = (id:string) => '/stories/measure/' + id + '/'
export const num = (i:number) => String(i+1).padStart(2,'0')
export function Collection(){
  useEffect(()=>{
    if(location.hash==='#measure-title')document.getElementById('measure-title')?.scrollIntoView({behavior:'instant'})
  },[])
  return <section className="mm-collection" aria-labelledby="measure-title">
    <div className="mm-intro">
      <div><p className="blog-eyebrow">Five experiments / From my archive</p>
      <h2 id="measure-title">What the stack <em>leaves out.</em></h2></div>
      <p>When I combine a night of exposures, I get a better photograph. When I take them apart, I can follow an asteroid, time an eclipse and even weigh the Sun. Try the measurements with me.</p>
    </div>
    <div className="mm-books">{entries.map((item,i)=>{
      const [width,height]=sizes[item.id as keyof typeof sizes].sky
      return <a key={item.id} href={item.path}>
        <img src={base(item.id)+'sky-900.webp'} alt={item.imageAlt} width={width} height={height} loading="lazy"/>
        <div><span>{num(i)} / {item.tag}</span><h3>{item.title}</h3><p>{item.description}</p>
          <b>{item.action} <span aria-hidden="true">↗</span></b></div></a>
    })}</div>
  </section>
}
