import { lazy, Suspense } from 'react'
const Index=lazy(()=>import('./Blog').then(m=>({default:m.BlogIndex})))
const Article=lazy(()=>import('./Blog').then(m=>({default:m.DarkSkyArticle})))
const Lagoon=lazy(()=>import('./LagoonFieldNote').then(m=>({default:m.LagoonFieldNote})))
const M81=lazy(()=>import('./M81Post').then(m=>({default:m.M81Post})))
const Psr=lazy(()=>import('./PsrPost').then(m=>({default:m.PsrPost})))
const Sun=lazy(()=>import('./SunPost').then(m=>({default:m.SunPost})))
const Sunny=lazy(()=>import('./SunnyPost').then(m=>({default:m.SunnyPost})))
const Homeport=lazy(()=>import('./HomeportPost').then(m=>({default:m.HomeportPost})))
const Measure=lazy(()=>import('./measure/MeasurePage'))
export function BlogRoute({measure,article=false,m81=false,lagoon=false,psr=false,sun=false,homeport=false,sunny=false}:{measure?:string;article?:boolean;m81?:boolean;lagoon?:boolean;psr?:boolean;sun?:boolean;homeport?:boolean;sunny?:boolean}) {return <Suspense fallback={<div role="status" style={{minHeight:'60vh',padding:'120px 6%',color:'#eee9dd',background:'#0c151b'}}>Loading field notes…</div>}>{measure?<Measure id={measure}/>:sunny?<Sunny/>:homeport?<Homeport/>:sun?<Sun/>:psr?<Psr/>:lagoon?<Lagoon/>:m81?<M81/>:article?<Article/>:<Index/>}</Suspense>}
