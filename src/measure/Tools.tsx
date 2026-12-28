import {useId,useState,type ReactNode} from 'react'
import rock from './rock.json'
import minima from './minima.json'
import clocks from './clocks.json'
import pairs from './pairs.json'
import giants from './giants.json'
import {base} from './Collection'

type Point=[number,number]
type Series={pts:Point[],className:string,kind?:'line'|'dash'}
const dec=(x:number,k=2)=>Number(x).toLocaleString('en-US',{minimumFractionDigits:k,maximumFractionDigits:k})
function Choice({label,value,select,options}:{label:string;value:number;select:(n:number)=>void;options:string[]}){
  return <div className="mm-options" role="group" aria-label={label}>{options.map((s,i)=><button type="button" key={s} aria-pressed={i===value} onClick={()=>select(i)}>{s}</button>)}</div>
}
function Numbers({list}:{list:[string,string][]}){
  return <dl className="mm-values" aria-live="polite">{list.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
}
function Tool({title,children,anchor=true}:{title:string;children:ReactNode;anchor?:boolean}){
  return <section id={anchor?'experiment':undefined} className="mm-tool" aria-label={title}>
    <p className="mm-label">Try it with my data</p><h3>{title}</h3>
    {children}
  </section>
}
function Scale({min,max,step,value,units,onChange,label}:{min:number;max:number;step:number;value:number;units:string;onChange:(n:number)=>void;label:string}){
  const id=useId()
  return <div className="mm-range"><label htmlFor={id}>{label} <strong>{dec(value)} {units}</strong></label>
    <input id={id} type="range" min={min} max={max} value={value} step={step} onChange={e=>onChange(+e.currentTarget.value)} aria-valuetext={dec(value)+' '+units}/>
    <div><span>{min}</span><span>{max}</span></div>
  </div>
}
function Graph({x,y,tx,ty,lines,alt,legend,at}:{x:Point;y:Point;tx:number[];ty:number[];lines:Series[];alt:string;legend:string[];at?:Point}){
  const px=(v:number)=>58+475*(v-x[0])/(x[1]-x[0])
  const py=(v:number)=>34+200*(y[1]-v)/(y[1]-y[0])
  return <svg viewBox="0 0 560 297" role="img" aria-label={alt} className="mm-graph">
    <text x="58" y="18">{legend[1]}</text>
    {ty.map(t=><g key={t}><path d={'M58 '+py(t)+'h475'} className={t===0?'axis':'grid'}/><text x="47" y={py(t)+5} textAnchor="end">{t}</text></g>)}
    {tx.map(t=><g key={t}><path d={'M'+px(t)+' 34v200'} className="grid"/><text x={px(t)} textAnchor="middle" y="255">{t}</text></g>)}
    {lines.map(({pts,className,kind},i)=><g key={i} className={className}>
      {kind?<polyline fill="none" stroke="currentColor" strokeWidth={kind==='line'?2.75:1.7} strokeDasharray={kind==='dash'?'5 5':undefined}
        points={pts.map(([u,v])=>px(u).toFixed(2)+','+py(v).toFixed(2)).join(' ')}/>
        :pts.map(([u,v],j)=><circle fill="currentColor" cx={px(u)} cy={py(v)} r={className==='field'?2.45:3.2} key={j}/>)}
      </g>)}
    {at&&<g><line x1={px(at[0])} x2={px(at[0])} y1="34" y2="234" stroke="#f2b875" strokeDasharray="3 4"/><circle cx={px(at[0])} cy={py(at[1])} r="6" fill="#ffcb7f" stroke="#102129" strokeWidth={2}/></g>}
    <text x="296" y="286" textAnchor="middle">{legend[0]}</text>
  </svg>
}
export function RockFinder(){
  const [i,setI]=useState(0)
  const [mark,setMark]=useState(false)
  const times=['First','Middle','Last']
  return <Tool title="Which dot moved?"><div className="mm-split">
    <div className="mm-stamp">
      {times.map((time,k)=><img key={k} hidden={k!==i} width={241} height={241} src={base('sun')+'sub-'+k+'.png'} alt={time+' of three frames in Perseus, with a star near lower right and the moving object on the left.'}/>)}
      {mark&&<span style={{left:rock.stamps[i][0]+'%',top:rock.stamps[i][1]+'%'}}/>}
    </div>
    <div><p>Switch between the first and last frames. Use the star in the lower right as a reference.</p>
      <Choice label="Frame in sequence" options={times} select={setI} value={i}/>
      <button className="mm-plain" type="button" onClick={()=>setMark(!mark)} aria-pressed={mark}>{mark?'Hide circle':'Show the asteroid'}</button>
      <p className="mm-note">Three frames spanning 4 h 45 min on December 8, 2026. Each lasted 120 seconds. Same sky grid and display stretch in local noise units. North to the left.</p>
    </div></div></Tool>
}
export function RockLab(){
  const [camera,select]=useState(0)
  const [p,setP]=useState(rock.cameras[0].p)
  const info=rock.cameras[camera]
  const dist=206264.806247*6378.137/p
  const length=dist/rock.au
  const mass=4*Math.PI**2*(length*1000)**3/(6.67430e-11*31557600**2)/1e30
  // For least squares, the squared scatter is a parabola. Two aggregate
  // scatter values and its vertex specify it at any trial angle.
  const base=rock.profile[0][camera]**2
  const rms=Math.sqrt(info.rms**2+(base-info.rms**2)*((p-info.p)/info.p)**2)
  const pts:Point[]=rock.profile.slice(120,191).map((row,i)=>[2.4+i/50,row[camera]])
  const labels=camera===0?[0.1,0.15,0.2,0.25,0.3]:[0.3,0.33,0.36,0.39,0.42]
  const presets=[info.p-info.sigma,info.p,info.p+info.sigma]
  return <Tool title="Which angle fits best?" anchor={false}>
    <p>Move the gold dot along the curve. Lower means the model came closer to the asteroid in all three nights combined. Switch cameras to find a second minimum.</p>
    <Choice label="Camera fit" options={['SQA85 · 240 positions','SQA55 · 365 positions']} select={i=>{select(i);setP(rock.cameras[i].p)}} value={camera}/>
    <Graph x={[2.4,3.8]} y={[labels[0],labels[4]]} tx={[2.4,2.7,3,3.3,3.6,3.8]} ty={labels}
      lines={[{className:'water',kind:'line',pts}]} at={[p,rms]}
      legend={['Trial parallax (arcsec)','Scatter (arcsec)']} alt={'The two-coordinate scatter for '+info.name+' reaches a minimum at '+dec(info.p,3)+' arcseconds of parallax. The vertical scale changes with the camera.'}/>
    <Scale label="Parallax" min={2.4} max={3.8} value={p} units="arcsec" onChange={setP} step={.01}/>
    <Choice label="Select an angle from the fit" options={['Lower angle','Best fit','Higher angle']} select={i=>setP(presets[i])} value={presets.indexOf(p)}/>
    <Numbers list={[[ 'Scatter · '+info.name,dec(rms,3)+'″'],['Length of 1 AU',dec(length/1e6,1)+' M km'],['Solar mass',dec(mass)+' × 10³⁰ kg']]}/>
    <p className="mm-note">M km means million kilometres. The presets use unrounded angles. The vertical scale changes with the camera. Both axes on the sky count in each measurement of scatter.</p>
  </Tool>
}
export function LightLab(){
  const [a,choose]=useState(clocks.best)
  const [unit,change]=useState(0)
  const length=[149597870.7,148915336.606][unit]
  const delta=clocks.delta*a
  const pts:Point[]=clocks.profile.map((v,i)=>[i/50,v])
  const k=a*50, j=Math.floor(k)
  const at=clocks.profile[j]+(k-j)*((clocks.profile[j+1]??clocks.profile[j])-clocks.profile[j])
  const hi=Math.ceil(Math.max(...clocks.profile)/10)*10
  return <Tool title="How fast must the light travel?">
    <p>Each point on this curve represents a trial light travel time. Lower means the 14 clocks agree better. Start at zero to see what happens if the light gets here instantly.</p>
    <Graph x={[0,18]} y={[0,hi]} tx={[0,3,6,9,12,15,18]} ty={[0,hi/4,hi/2,hi*3/4,hi]} lines={[{kind:'line',className:'water',pts}]} at={[a,at]} legend={['Minutes per AU','Extra χ² above the minimum']} alt="A curve of fit penalty with a low point near eight minutes per astronomical unit. Instant light is about 33 chi-square units worse."/>
    <Scale label="Travel time" value={a} min={0} max={18} step={.02} units="min/AU" onChange={choose}/>
    <Choice label="Choose a travel time" options={['Instant','My estimate','Reference']} select={i=>choose([0,clocks.best,149597870.7/299792.458/60][i])} value={[0,clocks.best,149597870.7/299792.458/60].indexOf(a)}/>
    <Numbers list={[[ 'Extra path in time',dec(delta,1)+' min'],['Fit penalty',dec(at,1)],['Speed',a===0?'Infinite':dec(Math.round(length/(60*a)/1000)*1000,0)+' km/s']]}/>
    <p>Which length of the astronomical unit should I use?</p>
    <Choice label="Length in kilometres per AU" value={unit} select={change} options={['Defined AU','From Pickeringia']}/>
    <p className="mm-note">Changing that length affects only the speed. The curve interpolates the saved fits. Its minimum near 7.9 minutes differs slightly from the 7.82 obtained by combining the individual stars. The latter was the estimate chosen in advance.</p>
  </Tool>
}
export function NovaLab(){
  const [i,to]=useState(0)
  const [show,reveal]=useState(false)
  return <Tool title="One point survives the subtraction"><div className="mm-split">
    <div className="mm-stamp mm-pixels">
      {['before','after','difference'].map((name,j)=><img key={name} hidden={j!==i} width={81} height={81} src={base('nova')+name+'.png'} alt={['November comparison field, with no significant light at the centre.','December image. A faint source has appeared in the centre.','After subtraction most fixed stars disappear. The point in the middle remains.'][j]}/>)}
      {show&&<span style={{left:'50%',top:'50%'}}/>}
    </div>
    <div><p>Try changing the month before showing the circle. Then subtract November from December.</p>
      <Choice label="Which observation" options={['Nov 19','Dec 11','Subtract']} select={to} value={i}/>
      <button type="button" className="mm-plain" aria-pressed={show} onClick={()=>reveal(!show)}>{show?'Hide circle':'Show the nova'}</button>
      <p className="mm-note">81 × 81 pixels, enlarged. Matched star shapes, local background removed and one shared display scale. Dates are observing nights.</p></div>
  </div></Tool>
}
export function BinaryLab(){
  const [i,choose]=useState(0)
  const [units,select]=useState(0)
  const [zoom,crop]=useState(true)
  const pair=pairs[i]
  const values:Point[]=pair.points.map(([t,d])=>[t,units?100*10**(-.4*d):d])
  const sorted=values.map(p=>p[1]).sort((a,b)=>a-b)
  const upper=Math.ceil(sorted.at(zoom?-3:-1)!*(units ? .05 : 5))/(units ? .05 : 5)
  const lower=Math.floor(sorted[zoom?2:0]*(units ? .05 : 5))/(units ? .05 : 5)
  const pts=values.filter(([,d])=>d>=lower&&d<=upper)
  const mid=Number(((upper+lower)/2).toFixed(2))
  return <Tool title="Spend a night with one star">
    <label className="mm-select">Choose a binary
      <select value={i} onChange={e=>choose(+e.currentTarget.value)}>{pairs.map((v,j)=><option key={v.name} value={j}>{v.name}</option>)}</select>
    </label>
    <Graph x={[3,10]} y={units?[lower,upper]:[upper,lower]} tx={[3,4,5,6,7,8,9,10]} ty={[lower,mid,upper]} lines={[{className:'water',pts}]} alt={'Brightness of '+pair.name+' through the night of September 15. The vertical scale increases in brightness upward.'} legend={['16 September 2026 · UT (hours)',units?'Relative light (%)':'Magnitudes fainter']}/>
    <Choice label="Brightness unit" options={['Magnitude','Relative light']} value={units} select={select}/>
    <Numbers list={[[ 'Orbital period',dec(pair.period)+' h'],['Comparison stars',String(pair.n)],['Points displayed',pts.length+' / '+values.length]]}/>
    <button className="mm-plain" type="button" onClick={()=>crop(!zoom)}>{zoom?'Show every point':'Zoom in on the curve'}</button>
    <p className="mm-note">Each dot is a two-minute exposure. I set the bright end of each curve to 100% using its fourth percentile in magnitude. Noise can push points above that. The closer view sets the axes using the third highest and third lowest values. It changes no fits.</p>
  </Tool>
}
export function ClusterLab(){
  const [i,choose]=useState(0)
  const a=giants.stars.filter(([, ,flag])=>i===0 || (i===1?flag:!flag))
  const pts:Point[]=a.map(([x,y])=>[x,y])
  return <Tool title="Take away the unrelated stars">
    <p>Every dot is a clean measurement from my camera. Change which stars count. Watch the bend near magnitude 15 and the giants above it.</p>
    <Choice label="Select the cluster or field stars" value={i} select={choose} options={['All measured','Members','Other stars']}/>
    <Graph x={[-.15,1.75]} y={[17,10.8]} tx={[0,.4,.8,1.2,1.6]} ty={[11,12,13,14,15,16,17]} lines={[{className:i===1?'water':'field',pts}]} alt="Colour versus magnitude in the cluster field. Gaia selection reveals a turnoff near magnitude fifteen and a red giant branch." legend={['Bluer      ←      Colour (mag)      →      Redder','Apparent magnitude']}/>
    <p className="mm-note">{pts.length} of {giants.stars.length} stars shown. Higher means brighter. Positions stay fixed between views. Gaia selected the likely members by motion and parallax.</p>
  </Tool>
}
export function MinimaLab(){
  const [i,choose]=useState(0)
  const [t0,period,zero]=i===0?[2452500.5045,1.8571884,3327]:[2446321.644,1.857184,0]
  const timing=(h:number,e:number):Point=>[2000+(h-2451544.5)/365.25,(h-t0-(e-zero)*period)*1440]
  const pts=minima.map(([h,e])=>timing(h,e))
  const me=timing(2461299.84521,8065)
  const nov=pts[9][1]
  const label=(v:number)=>dec(Math.abs(v),1)+' min '+(v>0?'late':'early')
  return <Tool title="Was the eclipse early or late?" anchor={false}>
    <p>Switch the timetable. Every observed time stays the same. Above zero means the star reached minimum after the prediction. The gold dot is my September measurement.</p>
    <Choice options={['AAVSO VSX','VarAstro']} select={choose} value={i} label="Timetable for primary eclipses"/>
    <Graph x={[2004,2028]} y={[-32,32]} tx={[2005,2010,2015,2020,2025]} ty={[-30,-15,0,15,30]}
      lines={[{className:'water',pts}]} at={me} alt={'Historical primary eclipses of HS And since 2005. My eclipse is '+label(me[1])+' with this timetable.'}
      legend={['Year of observation','Observed − calculated (min)']}/>
    <p className="mm-legend"><span>● Published timings</span><span>● My measurement</span></p>
    <Numbers list={[[ 'Period',period.toFixed(7)+' d'],['Nov 2020 · R',label(nov)],['Sep 2026',label(me[1])]]}/>
    <p className="mm-note">Eleven tabulated primary minima from VarAstro, 2005–2020, plus my own. The last two blue points nearly coincide. They are measurements of one eclipse in two filters.</p>
  </Tool>
}
export function DustLab(){
  const [i,choose]=useState(2)
  const ebv=[.034,.067,.087,.107][i]
  const selected=giants.stars.filter(([, ,flag])=>flag)
  function temp(c:number,s:boolean){
    const x=c-1.33*ebv, z=.06
    const [a,b,d,e,f,g]=s?[.5323,.4775,-.0344,-.011,-.002,-.0009]:[.4929,.5092,-.0353,.0192,-.002,-.0395]
    return 5040/(a+b*x+d*x*x+e*z+f*z*z+g*z*x)
  }
  function median(sub:number[][],isGiant=false){
    const k=sub.map(([c])=>temp(c,isGiant)).sort((a,b)=>a-b)
    return dec((k[Math.floor((k.length-1)/2)]+k[Math.floor(k.length/2)])/2,0)+' K'
  }
  const bend=selected.filter(([c,m])=>m>14.7&&m<15.4&&c<1)
  const red=selected.filter(([c,m])=>m<14.4&&c-1.33*.087>.8)
  const blue=selected.filter(([c,m])=>m<14.7&&c<.72)
  return <Tool title="How much dust is in the way?" anchor={false}>
    <p>Choose a reddening E(B−V) in magnitudes. More dust between here and NGC 188 means a star of the same measured colour must be intrinsically bluer and hotter.</p>
    <Choice options={['0.034','0.067','0.087','0.107']} value={i} select={choose} label="Assumed reddening in magnitudes"/>
    <Numbers list={[[bend.length+' near turnoff',median(bend)],[red.length+' giants',median(red,true)],[blue.length+' blue candidates',median(blue)]]}/>
    <p className="mm-note">Median temperatures for three fixed selections. I left the digits visible so you can compare the shifts. The individual temperatures are uncertain by far more than one kelvin. At 0.107 the bluest star falls 0.002 magnitude beyond the calibration range. It does not set the median.</p>
  </Tool>
}
