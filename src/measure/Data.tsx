import {useContext} from 'react'
import {PageKey} from './Parts'
import rock from './rock.json'
import clocks from './clocks.json'
import outburst from './outburst.json'
import pairs from './pairs.json'
import minima from './minima.json'
import giants from './giants.json'

function File({file,name,columns,rows}:{file:string;name:string;columns:string;rows:(string|number)[][]}){
  // Only the plotted numbers and catalogue names. No file paths or observing-site metadata.
  const csv=[columns,...rows.map(row=>row.map(x=>typeof x==='string'?'"'+x.replaceAll('"','""')+'"':String(x)).join(','))].join('\r\n')+'\r\n'
  return <a download={file+'.csv'} href={'data:text/csv;charset=utf-8,'+encodeURIComponent(csv)}>
    <span>{name} ↓</span><small>CSV · {rows.length.toLocaleString('en-US')} rows</small></a>
}
export function Data(){
  const id=useContext(PageKey)
  return <div className="mm-data">
    <p className="mm-label">Take the measurements with you</p>
    {id==='sun'&&<>
      <File file="pickeringia" name="The two parallax curves" columns="trial_parallax_arcsec,sqa85_rms_arcsec,sqa55_rms_arcsec" rows={rock.profile.map((row,i)=>[i/50,...row])}/>
      <p>Each row tests one angle on all three nights. The three-point calculation above gives 3.056 arcseconds on the 85 and 3.082 on the 55. These are summaries of the fit. I keep the individual telescope positions private.</p></>}
    {id==='light'&&<>
      <File file="m4-stars" name="The fourteen clocks" columns="star,period_h,minutes_per_au,error_minutes_per_au,measurements" rows={clocks.stars}/>
      <File file="m4-fit" name="The light travel time curve" columns="minutes_per_au,extra_chi_square" rows={clocks.profile.map((v,i)=>[i/50,v])}/>
      <p>The first file gives one estimate per star. Multiply any of those estimates by 1.15452 AU to get its June to September delay. The second file samples the fitted curve every 0.02 min/AU.</p></>}
    {id==='nova'&&<>
      <File file="andromeda-nova" name="December against two references" columns="new_night,reference_night,positive_candidates,full_snr,half_a_snr,half_b_snr,gaia_g_like_mag" rows={outburst.records.map(([a,b,...row])=>['2026-12-'+String(a).slice(2),'2026-'+String(b).slice(0,2)+'-'+String(b).slice(2),...row])}/>
      <p>Each row refers to one subtraction. The brightness and signal-to-noise columns are measured at the published position, separately from the field search that produced the candidate lists.</p></>}
    {id==='eclipse'&&<>
      <File file="andromeda-binaries" name="All eight light curves" columns="star,period_h,comparison_count,hours_utc_20260916,delta_mag" rows={pairs.flatMap(p=>p.points.map(row=>[p.name,p.period,p.n,...row]))}/>
      <File file="hs-and-timings" name="Primary minima of HS And" columns="hjd,cycle_varastro,source" rows={[...minima.map(row=>[...row,'VarAstro']),[2461299.84521,8065,'One More Photon']]}/>
      <p>The first file includes the points outside the zoomed view. For VSX subtract 3,327 from the cycle numbers in the second file. The two timings at cycle 6,913 are in R then V.</p></>}
    {id==='cluster'&&<>
      <File file="ngc-188" name="Colours, magnitudes and membership" columns="calibrated_bp_minus_rp_mag,calibrated_g_mag,likely_member" rows={giants.stars}/>
      <p>A 1 in the last column marks a likely member. Plot the first two columns with magnitude decreasing upwards. The values come from the colour camera after calibration to Gaia.</p></>}
  </div>
}
