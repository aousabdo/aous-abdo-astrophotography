import {useCallback, useEffect, useMemo, useRef, useState} from 'react'
import sky from './sunny-sky.json'

/* The whole sky over Amargosa Valley on the night of 23 December 2026, as you would see it lying on your back.
   Positions of date for the stars, the Moon and every photographed object; the town's rounded position, never the house. */
type Group='yard'|'dvo'|'else'
type Target={id:string;name:string;group:Group;ra:number;dec:number;top:number;at:string}
export type SkyCard={img:string;full?:string;tall?:boolean;title:string;text:string;href?:string}
const RAD=Math.PI/180, HOURS=14
const targets=sky.targets as Target[]
const stars=sky.stars as number[][]
const moonTrack=sky.moon as number[][]
const sinLat=Math.sin(sky.lat*RAD), cosLat=Math.cos(sky.lat*RAD)

/** Height above the horizon and compass direction, in degrees, at `h` hours after 5 PM Pacific. */
export function altAz(ra:number,dec:number,h:number) {
  const H=(sky.lst0+sky.rate*h-ra)*RAD, sd=Math.sin(dec*RAD), cd=Math.cos(dec*RAD)
  const sa=sd*sinLat+cd*cosLat*Math.cos(H), alt=Math.asin(Math.max(-1,Math.min(1,sa)))
  const az=Math.atan2(-Math.sin(H)*cd*cosLat,sd-sa*sinLat)
  return {alt:alt/RAD,az:((az/RAD)+360)%360}
}
/** Looking straight up with south at the bottom: east is on the left. Returns -1..1 for the visible sky. */
function place(alt:number,az:number) {const r=(90-alt)/90; return {x:-Math.sin(az*RAD)*r,y:-Math.cos(az*RAD)*r}}
function moonAt(h:number) {
  const i=Math.min(moonTrack.length-2,Math.max(0,Math.floor(h))), f=h-i, a=moonTrack[i], b=moonTrack[i+1]
  let d=b[0]-a[0]; if(d>180)d-=360; if(d<-180)d+=360
  return altAz(a[0]+d*f,a[1]+(b[1]-a[1])*f,h)
}
function clock(h:number) {const m=Math.round(((17+h)%24)*60), hh=Math.floor(m/60)%24; return `${hh%12||12}:${String(m%60).padStart(2,'0')} ${hh<12?'AM':'PM'}`}
function clockOf(hhmm:string) {const [h,m]=hhmm.split(':').map(Number); return `${h%12||12}:${String(m).padStart(2,'0')} ${h<12?'AM':'PM'}`}
const COMPASS=['north','north-east','east','south-east','south','south-west','west','north-west']
const compass=(az:number)=>COMPASS[Math.round(az/45)%8]
function tint(bv:number) {return bv<0?'205,221,255':bv<.35?'236,240,255':bv<.8?'255,246,232':bv<1.3?'255,226,190':'255,206,160'}
/* The three shapes most people can find, joined up faintly (J2000 is close enough for a guide line). */
const FIGURES:[string,number[][][]][]=[
  ['Orion',[[[88.79,7.41],[81.28,6.35]],[[88.79,7.41],[85.19,-1.94]],[[81.28,6.35],[83.0,-.3]],[[85.19,-1.94],[84.05,-1.2],[83.0,-.3]],[[85.19,-1.94],[86.94,-9.67]],[[83.0,-.3],[78.63,-8.2]],[[86.94,-9.67],[78.63,-8.2]]]],
  ['Big Dipper',[[[165.93,61.75],[165.46,56.38],[178.46,53.69],[183.86,57.03],[193.51,55.96],[200.98,54.93],[206.89,49.31]],[[165.93,61.75],[183.86,57.03]]]],
  ['Cassiopeia',[[[2.29,59.15],[10.13,56.54],[14.18,60.72],[21.45,60.24],[28.6,63.67]]]],
]
const NAMED:[string,number,number][]=[['Sirius',101.29,-16.72],['Capella',79.17,46.0],['Vega',279.23,38.78],['Aldebaran',68.98,16.51],['Procyon',114.83,5.22],['Regulus',152.09,11.97],['Arcturus',213.92,19.18],['Polaris',37.95,89.26]]

type Spot={x:number;y:number;r:number}
/** `taken` holds the round pictures (canvas pixels); names look for a free place around their star and stay away when there is none. */
function drawSky(cv:HTMLCanvasElement,h:number,taken:Spot[]) {
  const W=cv.width,c=cv.getContext('2d'); if(!c)return
  const R=W/2,k=W/1400,px=(x:number)=>R+x*R*.965,py=(y:number)=>R+y*R*.965
  c.clearRect(0,0,W,W); c.save(); c.beginPath(); c.arc(R,R,R*.965,0,7); c.clip()
  const g=c.createRadialGradient(R,R*.92,0,R,R,R); g.addColorStop(0,'#0b1a33'); g.addColorStop(.62,'#0c1a31'); g.addColorStop(.9,'#16243a'); g.addColorStop(1,'#2a3040'); c.fillStyle=g; c.fillRect(0,0,W,W)
  // the last and first light, low in the west and the east
  for(const [t0,t1,ex] of [[0,1.25,.95],[12.3,14,-.95]] as const){const a=ex>0?1-Math.min(1,Math.max(0,(h-t0)/(t1-t0))):Math.min(1,Math.max(0,(h-t0)/(t1-t0))); if(a>0){const q=c.createRadialGradient(px(ex),py(.28),0,px(ex),py(.28),R*1.15); q.addColorStop(0,`rgba(255,150,84,${.62*a})`); q.addColorStop(.4,`rgba(214,106,104,${.26*a})`); q.addColorStop(1,'rgba(80,60,110,0)'); c.fillStyle=q; c.fillRect(0,0,W,W)}}
  const m=moonAt(h)
  if(m.alt>-2){const p=place(m.alt,m.az),q=c.createRadialGradient(px(p.x),py(p.y),0,px(p.x),py(p.y),R*.95); q.addColorStop(0,'rgba(226,232,255,.34)'); q.addColorStop(.12,'rgba(190,205,240,.17)'); q.addColorStop(1,'rgba(150,170,220,0)'); c.fillStyle=q; c.fillRect(0,0,W,W)}
  c.strokeStyle='rgba(238,233,221,.10)'; c.lineWidth=1.2*k; for(const a of [30,60]){c.beginPath(); c.arc(R,R,R*.965*(90-a)/90,0,7); c.stroke()}
  c.strokeStyle='rgba(229,190,136,.30)'; c.lineWidth=1.3*k
  for(const [,lines] of FIGURES)for(const l of lines){c.beginPath(); let pen=false; for(const [ra,dec] of l){const a=altAz(ra,dec,h); if(a.alt<0){pen=false;continue} const p=place(a.alt,a.az); if(pen)c.lineTo(px(p.x),py(p.y)); else c.moveTo(px(p.x),py(p.y)); pen=true} c.stroke()}
  for(const [ra,dec,mag,bv] of stars){const a=altAz(ra,dec,h); if(a.alt<0)continue; const p=place(a.alt,a.az),x=px(p.x),y=py(p.y),r=Math.max(.75,(4.9-mag)*.86)*k,dim=Math.min(1,.35+a.alt/22),al=Math.min(1,.34+(4.9-mag)*.17)*dim
    if(mag<1.6){const q=c.createRadialGradient(x,y,0,x,y,r*5.5); q.addColorStop(0,`rgba(${tint(bv)},${.5*dim})`); q.addColorStop(1,`rgba(${tint(bv)},0)`); c.fillStyle=q; c.beginPath(); c.arc(x,y,r*5.5,0,7); c.fill()}
    c.fillStyle=`rgba(${tint(bv)},${al})`; c.beginPath(); c.arc(x,y,r,0,7); c.fill()}
  if(m.alt>-1){const p=place(m.alt,m.az),x=px(p.x),y=py(p.y),r=19*k,q=c.createRadialGradient(x,y,r*.6,x,y,r*4); q.addColorStop(0,'rgba(250,247,236,.75)'); q.addColorStop(1,'rgba(250,247,236,0)'); c.fillStyle=q; c.beginPath(); c.arc(x,y,r*4,0,7); c.fill(); c.fillStyle='#fbf7ea'; c.beginPath(); c.arc(x,y,r,0,7); c.fill()}
  // names
  const f=Math.max(20*k,10.5*W/(cv.clientWidth||W)), used:[number,number,number,number][]=[]; c.font=`${Math.round(f)}px "DM Mono",ui-monospace,monospace`; c.textAlign='left'
  const free=(x:number,y:number,w:number)=>taken.every(q=>Math.hypot(Math.max(x-q.x,0,q.x-x-w),Math.max(y-q.y,0,q.y-y-f))>q.r)&&used.every(u=>x+w<u[0]||u[0]+u[2]<x||y+f<u[1]||u[1]+u[3]<y)&&[[x,y],[x+w,y],[x,y+f],[x+w,y+f]].every(q=>Math.hypot(q[0]-R,q[1]-R)<R*.95)
  const label=(t:string,x0:number,y0:number,x1:number,y1:number,gap:number)=>{const w=c.measureText(t).width,mx=(x0+x1)/2,my=(y0+y1)/2; for(const [x,y] of [[x1+gap,my-f*.5],[x0-gap-w,my-f*.5],[mx-w/2,y1+gap],[mx-w/2,y0-gap-f]])if(free(x,y,w)){used.push([x-4*k,y-3*k,w+8*k,f+6*k]); c.fillText(t,x,y+f*.8); return}}
  if(m.alt>1){const p=place(m.alt,m.az); c.fillStyle='rgba(251,247,234,.9)'; label('Full Moon',px(p.x),py(p.y),px(p.x),py(p.y),30*k)}
  c.fillStyle='rgba(229,190,136,.72)'
  for(const [n,l] of FIGURES){const v=l.flat().map(([ra,dec])=>altAz(ra,dec,h)); if(v.some(q=>q.alt<2))continue; const w=v.map(q=>place(q.alt,q.az)),xs=w.map(q=>px(q.x)),ys=w.map(q=>py(q.y)); label(n,Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys),14*k)}
  c.fillStyle='rgba(206,216,222,.66)'
  for(const [n,ra,dec] of NAMED){const q=altAz(ra,dec,h); if(q.alt<4)continue; const p=place(q.alt,q.az); label(n,px(p.x),py(p.y),px(p.x),py(p.y),13*k)}
  c.restore(); c.strokeStyle='rgba(229,190,136,.55)'; c.lineWidth=2*k; c.beginPath(); c.arc(R,R,R*.965,0,7); c.stroke()
  c.strokeStyle='rgba(238,233,221,.5)'; c.lineWidth=1.4*k; c.beginPath(); c.moveTo(R-9*k,R); c.lineTo(R+9*k,R); c.moveTo(R,R-9*k); c.lineTo(R,R+9*k); c.stroke()
}

export function SunnySky({cards}:{cards:Record<string,SkyCard>}) {
  const [h,setH]=useState(4.75), [on,setOn]=useState('thor'), [play,setPlay]=useState(false)
  const canvas=useRef<HTMLCanvasElement>(null), box=useRef<HTMLDivElement>(null), hour=useRef(h), taken=useRef<Spot[]>([])
  const [size,setSize]=useState(620)
  useEffect(()=>{const el=box.current; if(!el)return; const o=new ResizeObserver(()=>setSize(el.clientWidth)); o.observe(el); setSize(el.clientWidth); return()=>o.disconnect()},[])
  useEffect(()=>{let live=true; void document.fonts?.ready.then(()=>{if(live&&canvas.current)drawSky(canvas.current,hour.current,taken.current)}); return()=>{live=false}},[])
  useEffect(()=>{if(!play)return; let id=0,last=performance.now(); const step=(t:number)=>{const d=Math.min(.1,(t-last)/1000); last=t; const n=hour.current+d*.62; if(n>=HOURS){setH(HOURS);setPlay(false);return} setH(n); id=requestAnimationFrame(step)}; id=requestAnimationFrame(step); return()=>cancelAnimationFrame(id)},[play])
  const start=useCallback(()=>{if(hour.current>=HOURS-.05){hour.current=0;setH(0)} setPlay(p=>!p)},[])
  // every picture at its true place; where two would cover each other they ease apart, and a fine line leads back to the true spot
  const chip=Math.max(26,Math.min(46,size*.064)), spots=useMemo(()=>{
    const R=size/2*.965, s=targets.map(t=>{const a=altAz(t.ra,t.dec,h),p=place(a.alt,a.az); return {t,...a,x0:size/2+p.x*R,y0:size/2+p.y*R,x:size/2+p.x*R,y:size/2+p.y*R}})
    const up=s.filter(q=>q.alt>1), min=chip*1.12, moon=moonAt(h), mp=place(moon.alt,moon.az), mx=size/2+mp.x*R, my=size/2+mp.y*R, clear=moon.alt>0?chip*.5+size*.022:0
    for(let n=0;n<40;n++){for(let i=0;i<up.length;i++)for(let j=i+1;j<up.length;j++){const a=up[i],b=up[j]; let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy); if(d>=min)continue; if(d<.01){dx=.01*(i-j);dy=.01;d=Math.hypot(dx,dy)} const f=(min-d)/d*.5; a.x-=dx*f;a.y-=dy*f;b.x+=dx*f;b.y+=dy*f}
      for(const q of up){const dx=q.x-mx||.01,dy=q.y-my||.01,d=Math.hypot(dx,dy); if(d<clear){q.x=mx+dx/d*clear;q.y=my+dy/d*clear}}}
    return s},[h,size,chip])
  useEffect(()=>{hour.current=h; const cv=canvas.current; if(!cv)return; const w=Math.round(size*Math.min(2,window.devicePixelRatio||1)); if(cv.width!==w){cv.width=w;cv.height=w} taken.current=spots.filter(q=>q.alt>1).map(q=>({x:q.x*w/size,y:q.y*w/size,r:(chip/2+(q.t.id===on?7:4))*w/size})); drawSky(cv,h,taken.current)},[h,size,spots,chip,on])
  const now=spots.find(s=>s.t.id===on)??spots[0], card=cards[now.t.id]
  const where=now.t.group==='yard'?'From Sunny’s yard, that night':now.t.group==='dvo'?'The same night, 2.7 miles away':'Taken elsewhere; over her roof that night'
  return <div className="sn-sky">
    <div className="sn-dome-col">
      <div className="sn-dome" ref={box}>
        <canvas ref={canvas} aria-hidden="true"/>
        <svg aria-hidden="true" viewBox={`0 0 ${size} ${size}`}>{spots.filter(s=>s.alt>1&&Math.hypot(s.x-s.x0,s.y-s.y0)>3).map(s=><g key={s.t.id}><line x1={s.x0} y1={s.y0} x2={s.x} y2={s.y}/><circle cx={s.x0} cy={s.y0} r="1.6"/></g>)}</svg>
        <span className="sn-card sn-n">N</span><span className="sn-card sn-s">S</span><span className="sn-card sn-e">E</span><span className="sn-card sn-w">W</span>
        {spots.map(s=>{const up=s.alt>1,sel=s.t.id===on; return <button key={s.t.id} type="button" className={`sn-chip sn-${s.t.group}${sel?' is-on':''}`} hidden={!up} aria-pressed={sel} aria-label={`${s.t.name}, ${Math.round(s.alt)} degrees up in the ${compass(s.az)}`} title={s.t.name} onClick={()=>setOn(s.t.id)} style={{left:s.x,top:s.y,width:chip,height:chip,opacity:Math.min(1,s.alt/9)}}><img src={`/stories/sunny/dome/${s.t.id}.jpg`} alt="" width="176" height="176" loading="lazy" decoding="async"/></button>})}
      </div>
      <div className="sn-time"><button type="button" onClick={start} aria-label={play?'Pause the night':'Play the night'}>{play?'Pause':'Play the night'}</button><label><span className="sn-clock">{clock(h)}</span><input type="range" min="0" max={HOURS} step=".05" value={h} aria-label="Time of night" aria-valuetext={clock(h)} onChange={e=>{setPlay(false);setH(Number(e.target.value))}}/></label></div>
      <p className="sn-legend"><i className="sn-yard"/>From her yard <i className="sn-dvo"/>Same night, 2.7 miles away <i className="sn-else"/>Taken elsewhere</p>
    </div>
    <div className="sn-panel" aria-live={play?'off':'polite'}>
      <a className={card.tall?'is-tall':''} href={card.full??card.img} target="_blank" rel="noreferrer" aria-label={`Open the full picture: ${card.title}`}><img key={card.img} src={card.img} alt={card.title} loading="lazy" decoding="async"/></a>
      <p className={`sn-where sn-${now.t.group}`}>{where}</p><h3>{card.title}</h3><p>{card.text}</p>
      <p className="sn-now">{now.alt>1?<>At {clock(h)}: <strong>{Math.round(now.alt)}° up</strong> in the {compass(now.az)}.</>:<>At {clock(h)}: below the horizon.</>} Highest in the dark: {now.t.top}° at {clockOf(now.t.at)}.</p>
      {card.href?<a className="sn-link" href={card.href} target="_blank" rel="noreferrer">Full details on AstroBin</a>:null}
    </div>
  </div>
}
