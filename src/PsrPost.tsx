import {useEffect, useState, type ReactNode} from 'react'
import {BlogHeader, BlogFooter} from './BlogChrome'
import './blog.css'
import './m81-post.css'
import './psr-post.css'

const AUTHOR='Dr. Aous Abdo'
export const PSR_PATH='/blog/greedy-for-photons/'
const media='/stories/psrb1259/'
const refs=[
  ['abdo11','Abdo et al. (2011) · Discovery of High-energy Gamma-ray Emission from the Binary System PSR B1259−63/LS 2883 around Periastron with Fermi','https://arxiv.org/abs/1103.4108','ApJ 736, L11. The Fermi LAT detection, the January flare, and the radio and X-ray comparison.'],
  ['tam11','Tam et al. (2011) · Discovery of GeV γ-ray Emission from PSR B1259−63/LS 2883','https://ui.adsabs.harvard.edu/abs/2011ApJ...736L..10T/abstract','ApJ 736, L10. An independent report of the GeV detection in the same issue.'],
  ['atel3085','Abdo et al. · ATel #3085, Fermi LAT detection of GeV gamma-ray emission from PSR B1259−63','https://www.astronomerstelegram.org/?read=3085','22 December 2010. The first LAT detection, from the 32 days up to periastron.'],
  ['atel3111','Kong et al. · ATel #3111','https://www.astronomerstelegram.org/?read=3111','The first report of the rising gamma-ray activity in January 2011.'],
  ['atel3115','Abdo et al. · ATel #3115, continued increasing gamma-ray flux from PSR B1259−63','https://www.astronomerstelegram.org/?read=3115','19 January 2011. The flux still climbing during the second disk crossing.'],
  ['nasa11','NASA Goddard (2011) · “Odd Couple” Binary Makes Dual Gamma-Ray Flares','https://www.nasa.gov/universe/odd-couple-binary-makes-dual-gamma-ray-flares','29 June 2011. NASA’s press release on the campaign and the flare, with interview quotes.'],
  ['svs11','NASA Scientific Visualization Studio (2011) · Stellar Odd Couple Makes Striking Flares','https://svs.gsfc.nasa.gov/10798/','ID 10798, 29 June 2011. The film, its transcript and full credits, and the orbit diagram.'],
  ['video','NASA Goddard on YouTube · NASA | Stellar Odd Couple Makes Striking Flares','https://www.youtube.com/watch?v=W4Bx4s45Xeo','The short narrated film about the system.'],
  ['johnston92','Johnston et al. (1992) · PSR 1259−63: a binary radio pulsar with a Be star companion','https://ui.adsabs.harvard.edu/abs/1992ApJ...387L..37J/abstract','ApJ 387, L37. The discovery of the pulsar at Parkes.'],
  ['later','Later passages · arXiv:1504.06343 (2014 and 2010) and arXiv:1805.03537 (2017)','https://arxiv.org/abs/1805.03537','The flare after the 2017 periastron, bright and changing from day to day.'],
  ['atca','CSIRO · Australia Telescope Compact Array','https://www.csiro.au/en/about/facilities-collections/atnf/australia-telescope-compact-array','Six 22-metre antennas; five on a 3 km rail track, the sixth fixed 3 km farther west.'],
  ['parkes','CSIRO · Parkes radio telescope, Murriyang, and Apollo 11','https://csiro.au/en/about/facilities-collections/atnf/parkes-radio-telescope-murriyang/apollo-11-moon-landing','The 1969 moonwalk broadcast and the telescope’s Wiradjuri name.'],
]
function Cite({id}:{id:string}) {return <a className="ifn-cite" href={`#psr-ref-${id}`} aria-label={`Reference: ${refs.find(r=>r[0]===id)?.[1]}`}>[source]</a>}
function Photo({file,alt,w,h,children}:{file:string;alt:string;w:number;h:number;children:ReactNode}) {
  return <figure className={'psr-photo'+(h>w?' psr-tall':'')}><a href={media+file} target="_blank" rel="noreferrer" aria-label={`Open full-size photo: ${alt}`}><img src={media+file} alt={alt} width={w} height={h} loading="lazy" decoding="async"/></a><figcaption>{children}</figcaption></figure>
}
function NasaVideo() {
  const [play,setPlay]=useState(false)
  const title='NASA | Stellar Odd Couple Makes Striking Flares'
  return <figure className="psr-photo psr-video">{play
    ?<div className="psr-video-frame"><iframe src="https://www.youtube-nocookie.com/embed/W4Bx4s45Xeo?autoplay=1&rel=0" title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div>
    :<button type="button" className="psr-video-frame psr-video-poster" onClick={()=>setPlay(true)} aria-label={`Play the NASA video: ${title}`}><img src={media+'nasa_video_still.jpg'} alt="NASA animation of the pulsar crossing the glowing gas disk around its star" width={1280} height={720} loading="lazy" decoding="async"/><span className="psr-play" aria-hidden="true"/><span className="psr-video-label">Play NASA’s film</span></button>}
    <figcaption><em>{title}</em>. NASA Goddard released the film on 29 June 2011, and its credits list me as the scientist. Video: NASA’s Goddard Space Flight Center. Playing it loads YouTube. <a href="https://www.youtube.com/watch?v=W4Bx4s45Xeo" target="_blank" rel="noreferrer">Watch on YouTube</a> · <a href="https://svs.gsfc.nasa.gov/10798/" target="_blank" rel="noreferrer">NASA’s page, with transcript and downloads</a></figcaption>
  </figure>
}
function Pair({children}:{children:ReactNode}) {return <div className="psr-pair">{children}</div>}
function Chapter({id,kicker,title,children}:{id:string;kicker:string;title:ReactNode;children:ReactNode}) {return <section id={id} className="ifn-chapter"><header className="ifn-prose"><p className="blog-eyebrow">{kicker}</p><h2>{title}</h2></header>{children}</section>}

export function PsrPost() {
  const [copied,setCopied]=useState(false)
  useEffect(()=>{document.title='Greedy for photons — One More Photon'},[])
  const share=async()=>{try{if(navigator.share)await navigator.share({title:'Greedy for photons',url:location.href});else{await navigator.clipboard.writeText(location.href);setCopied(true)}}catch{setCopied(false)}}
  return <div className="blog-root ifn-post psr-post"><a className="skip-link" href="#psr-article">Skip to article</a><BlogHeader article author={AUTHOR}/><main id="psr-article">
    <header className="ifn-hero"><div><a className="ifn-back" href="/blog/">The blog</a><p className="blog-eyebrow">FROM THE ARCHIVE / GAMMA-RAY ASTROPHYSICS</p><h1>Greedy<br/>for<br/><em>photons.</em></h1><p className="ifn-deck">Chasing a pulsar through a star,<br/>from inside the Parkes dish.</p><p className="ifn-standfirst">Before the refractors and the cameras, I was a gamma-ray astrophysicist. In December 2010 I went to Australia to meet a pulsar that dives through a giant star every 3.4 years.</p><p className="ifn-byline">By {AUTHOR}<br/><time dateTime="2026-12-06">6 December 2026</time> · 10 minute read</p><div className="ifn-actions"><button onClick={()=>void share()}>{copied?'Link copied':'Share article'}</button><button onClick={()=>window.print()}>Print article</button></div></div><figure><a href={media+'03_me_at_the_vertex.jpg'} target="_blank" rel="noreferrer" aria-label="Open the photo at the bottom of the Parkes dish"><img src={media+'03_me_at_the_vertex.jpg'} alt="The author in a yellow hard hat standing at the centre of the white bowl of the Parkes radio telescope, beside the cone at the vertex" width="1800" height="1350" fetchPriority="high"/></a><figcaption>At the bottom of the 64-metre Parkes dish, December 2010.</figcaption></figure></header>
    <dl className="ifn-facts"><div><dt>The pulsar spins</dt><dd>21 times a second</dd></div><div><dt>One orbit</dt><dd>3.4 years</dd></div><div><dt>Closest approach</dt><dd>15 Dec 2010</dd></div><div><dt>The gamma-ray flare</dt><dd>20–30× brighter</dd></div></dl>
    <nav className="ifn-jump" aria-label="In this article"><a href="#psr-couple">A strange couple</a><a href="#psr-campaign">The campaign</a><a href="#psr-narrabri">Narrabri</a><a href="#psr-parkes">Inside the Dish</a><a href="#psr-flare">The flare</a><a href="#psr-photons">Greedy for photons</a></nav>

    <section className="ifn-opening"><div className="ifn-prose"><p className="ifn-lead">About 7,500 light-years away, a dead star no wider than a city spins 21 times a second.</p><p>Once every 3.4 years it falls toward a giant blue star and whips around it. On the way in and again on the way out, it punches through the disk of gas the star throws off around its waist. Then it climbs back out into the dark for another three and a half years.</p><p>In December 2010 it was coming back. I was in Australia, at two of the world’s great radio telescopes, waiting for it.</p><p>Most of you know me from my photographs of nebulae and galaxies. Before the refractors and the cameras, I was a gamma-ray astrophysicist. This is the story behind a folder of photos that has sat in my library for sixteen years.</p></div></section>

    <Chapter id="psr-couple" kicker="THE SYSTEM" title={<>A very<br/><em>strange couple.</em></>}><div className="ifn-prose">
      <p>The dead star is <strong>PSR B1259−63</strong>, a pulsar: the collapsed core of an exploded star, a ball of neutrons spinning once every 47.76 milliseconds. On every turn it sweeps a beam of radio waves across the Earth, like a lighthouse. The Parkes telescope discovered it in 1989.<Cite id="johnston92"/></p>
      <p>Its partner is <strong>LS 2883</strong>, a hot, blue Be star more than twenty times the mass of the Sun. Be stars spin so fast that they shed a flattened disk of gas around their equators. The pulsar’s orbit is extremely stretched, with an eccentricity of about 0.87. For most of the orbit the two are far apart. Then for a few weeks the pulsar dives in to within about 100 million kilometres of the star, closer than Venus is to the Sun. Its orbit is tilted against the star’s disk, so it crosses that disk twice, once on the way in and once on the way out.<Cite id="abdo11"/></p>
    </div>
      <Photo file="nasa_b1259_diagram.jpg" w={1800} h={1079} alt="NASA diagram of the pulsar's orbit around LS 2883 and its gas disk, marking the November–December 2010 disk passage, closest approach on 15 December 2010, and the January–February 2011 passage">The system as seen from Earth, with the events of the 2010–2011 passage: faint gamma rays on the way in, closest approach on 15 December, and the intense flare on the way out. Diagram: NASA/Goddard Space Flight Center/Francis Reddy.<Cite id="svs11"/></Photo>
    <div className="ifn-prose">
      <p>The pulsar is not a passive passenger. It blows a wind of particles moving at nearly the speed of light. Near the star that wind crashes into the star’s own wind and into the disk. The collision lights up across the whole spectrum, from radio waves to gamma rays hundreds of billions of times more energetic than visible light.</p>
      <blockquote>Once every 3.4 years. A few months long. Miss it, and you wait until 2014.</blockquote>
      <p>In 2010 the closest approach, called <em>periastron</em>, fell on <strong>15 December</strong>.</p>
    </div></Chapter>

    <Chapter id="psr-campaign" kicker="ONE CHANCE, EVERY TELESCOPE" title={<>The<br/><em>campaign.</em></>}><div className="ifn-prose">
      <p>In 2010 I was working at the Naval Research Laboratory in Washington on data from NASA’s <strong>Fermi Gamma-ray Space Telescope</strong>. Fermi’s Large Area Telescope scans the entire sky every three hours. That made it the first gamma-ray telescope that could watch a passage of this system from beginning to end, day after day, without anyone having to point it.</p>
      <p>When you only get one chance every few years, you try to arrange as much coverage as you can. So we built a campaign around that one passage. I was the principal investigator and chief scientist of the NASA-funded international campaign.<Cite id="nasa11"/> Its telescopes covered the whole spectrum:</p>
      <ul className="ifn-results"><li><strong>Radio:</strong> the Parkes 64-metre dish and the Australia Telescope Compact Array</li><li><strong>Optical and infrared:</strong> Hubble, plus telescopes in Chile and South Africa</li><li><strong>X-rays:</strong> Swift, Suzaku, XMM-Newton, INTEGRAL and Chandra</li><li><strong>Gamma rays:</strong> Fermi in space, and the H.E.S.S. telescopes in Namibia at the highest energies</li></ul>
      <p>I managed the campaign and planned the observations. In late 2010 I flew to Australia to be at the radio telescopes as the pulsar came in. I ran observations, worked with the Parkes and Compact Array teams at the Australia Telescope National Facility, including Simon Johnston, a co-author on our paper, met astronomers working on this system, and gave lectures.</p>
      <h3>Two telescopes, two jobs</h3>
      <p><strong>Parkes listened to the pulses.</strong> As the pulsar slid behind the star’s wind, its clock-like pulses smeared out and then vanished completely, 16 days before periastron. They came back 15 days after. How the signal changed on the way in told us about the gas the pulsar was moving through.</p>
      <p><strong>The Compact Array listened to the collision.</strong> It followed the unpulsed radio glow from the place where the two winds meet, with twelve observations between a month before periastron and almost two months after, from 1.1 to 10 GHz.<Cite id="abdo11"/></p>
    </div></Chapter>

    <Chapter id="psr-narrabri" kicker="NARRABRI, NEW SOUTH WALES" title={<>Six dishes<br/><em>on a railway.</em></>}><div className="ifn-prose">
      <p>The Compact Array sits in flat farmland outside Narrabri, in northern New South Wales. It has six 22-metre dishes. Five of them ride on a three-kilometre east-west railway, and the sixth stands alone three kilometres farther west.<Cite id="atca"/> Moving the dishes along the track changes how sharply the array can see. It doesn’t take a picture the way a camera does. Each pair of antennas measures one piece of the radio sky, and a computer puts the pieces together.</p>
    </div>
      <Photo file="13_atca_rail_track.jpg" w={1600} h={1200} alt="A straight wide-gauge rail track through green grass leading to a white radio antenna">The Compact Array’s railway, with one of the antennas at the end of it.</Photo>
      <Pair><Photo file="14_atca_dish_from_below.jpg" w={1200} h={1600} alt="Looking up into the white underside and dish of a Compact Array antenna">Looking up into one of the antennas.</Photo><Photo file="15_atca_array.jpg" w={1600} h={1200} alt="Compact Array antennas spread across flat paddocks with gum trees">Antennas across the paddocks.</Photo></Pair>
    </Chapter>

    <Chapter id="psr-parkes" kicker="PARKES / MURRIYANG" title={<>Inside<br/><em>the Dish.</em></>}>
      <Photo file="01_parkes_avenue.jpg" w={1800} h={1350} alt="A road between two rows of tall pine trees, with the Parkes dish at the far end">The road in. The Dish appears at the end of the avenue of pines.</Photo>
      <div className="ifn-prose">
        <p>Parkes is the telescope from the film <em>The Dish</em>. It received the live television of the Apollo 11 moonwalk in 1969. Since 2020 it has also carried the name Murriyang, given by the Wiradjuri elders.<Cite id="parkes"/> And it is the telescope that discovered the pulsar I had come for.</p>
        <p>On the day these photos were taken, the observatory staff were working on the telescope, changing a receiver in the focus cabin and installing new equipment. They let me come along. So I got to do something most astronomers never do: walk <em>inside</em> a radio telescope.</p>
      </div>
      <Pair><Photo file="02_me_under_the_dish.jpg" w={1350} h={1800} alt="The author standing on the ground beneath the huge Parkes dish">For scale: me beneath the dish, which is 64 metres across.</Photo><Photo file="04_selfie_in_the_dish.jpg" w={1800} h={1350} alt="A smiling selfie in a yellow hard hat on the white surface of the dish">On the surface of the dish, hard hat on.</Photo></Pair>
      <div className="ifn-prose"><p>From the ground the dish looks smooth. Standing on it, you find a huge bowl of metal panels, and you notice how steep the sides are. At the centre is a white cone at the vertex, the lowest point of the whole surface. That’s where I am in the first photo of this post.</p></div>
      <Pair><Photo file="05_up_the_feed_leg.jpg" w={1800} h={1350} alt="Looking up through the steel framework under the dish, with a walkway running through it">Underneath the dish: the steel framework that holds the reflecting surface, with a walkway running up through it.</Photo><Photo file="06_view_from_the_leg.jpg" w={1800} h={1350} alt="Farmland, gum trees and smaller dishes seen through steel girders">The view out through the framework: gum trees, paddocks and smaller dishes on the site.</Photo></Pair>
      <Photo file="07_receiver_on_the_truck.jpg" w={1800} h={1350} alt="A cylindrical radio receiver with bundles of cables on the back of a truck">A receiver on the back of a truck, on its way to or from the focus cabin. Each receiver is built for its own band of radio frequencies, and they are swapped in and out depending on the observation.</Photo>
      <div className="ifn-prose"><p>The parts of a radio telescope you never see are the best. Inside the tower is a door labelled, simply, <em>Twister Room</em>. Behind it hangs a ring of cables. When the dish turns, the cables wind and unwind around it instead of tearing.</p></div>
      <Pair><Photo file="09_cable_twister.jpg" w={1350} h={1800} alt="A ring of hanging cables inside the Twister Room">Inside the Twister Room: the cables wind and unwind as the telescope turns.</Photo><Photo file="11_selfie_azimuth_drive.jpg" w={1800} h={1350} alt="A selfie in a yellow hard hat beside the grey machinery of the azimuth drive">Next to the azimuth drive.</Photo></Pair>
      <Pair><Photo file="10_azimuth_idle_rollers.jpg" w={1800} h={1350} alt="A grey steel housing with a plate reading Azimuth Idle Rollers">A plate on the turret marked “Azimuth Idle Rollers”.</Photo><Photo file="08_parkes_control_room.jpg" w={1800} h={1350} alt="The Parkes control room with a row of screens and hard hats on the desk">The control room in 2010: a wall of screens, with green hard hats waiting on the desk.</Photo></Pair>
      <Photo file="12_the_dish_visitor_centre.jpg" w={1800} h={1350} alt="The Parkes dish rising above the visitor centre between gum trees">The Dish above the Parkes visitor centre.</Photo>
    </Chapter>

    <Chapter id="psr-flare" kicker="WHAT HAPPENED NEXT" title={<>The flare<br/><em>nobody predicted.</em></>}><div className="ifn-prose">
      <p>I left Australia before periastron. The telescopes didn’t stop. Parkes and the radio telescopes kept watching, and so did Fermi, Swift, Suzaku, Hubble, Chandra and the rest of the campaign.</p>
      <h3>22 December 2010</h3>
      <p>One week after periastron we announced, in Astronomer’s Telegram #3085, Fermi’s first detection of GeV gamma rays from PSR B1259−63: a 5-sigma signal from the 32 days up to periastron, while the pulsar crossed the star’s disk for the first time. Until then the LAT had never seen a source at that spot.<Cite id="atel3085"/></p>
      <h3>Then it went quiet</h3>
      <p>After the first disk crossing the gamma rays faded below detection. We expected the second crossing, in January, to look much like the first.</p>
      <h3>Mid-January 2011</h3>
      <p>It didn’t. Kong and collaborators reported a rise,<Cite id="atel3111"/> and on 19 January we reported the gamma-ray flux still climbing.<Cite id="atel3115"/> About 30 days after periastron the system brightened within a few days to 20–30 times its pre-periastron level. The most intense days were 20 and 21 January and 2 February.</p>
      <p>At its brightest the system was putting out about 8 × 10³⁵ erg per second in gamma rays, assuming the emission goes out equally in all directions. That is almost exactly the pulsar’s <em>entire</em> spin-down power, all the energy it loses as it slows down. Taken at face value, nearly everything the pulsar had was coming out as gamma rays.<Cite id="abdo11"/></p>
      <blockquote>In radio and X-rays, nothing unusual happened.</blockquote>
      <p>The radio and X-ray light curves, including all the Compact Array data, looked like earlier passages while the gamma-ray sky lit up. A gamma-ray-only flare was not on anyone’s list of predictions.</p>
      <p>The paper appeared in <em>The Astrophysical Journal Letters</em> in July 2011, from the Fermi LAT Collaboration together with our radio, X-ray and TeV partners.<Cite id="abdo11"/> Tam and collaborators reported the GeV detection independently in the same issue.<Cite id="tam11"/> </p>
      <p>On 29 June 2011 NASA told the story in a press release and a short film. They interviewed me for it, and the release names me as the principal investigator of the NASA-funded international campaign.<Cite id="nasa11"/> What I told them then is still true:</p>
      <blockquote>“Even though we were waiting for this event, it still surprised us.”</blockquote>
    </div>
      <NasaVideo/>
      <Pair><Photo file="16_nrl_portrait_fermi_sky.jpg" w={1800} h={1198} alt="The author smiling in front of a large screen showing the Fermi gamma-ray sky map">At the Naval Research Laboratory, July 2011, with Fermi’s map of the gamma-ray sky behind me. Photo: U.S. Naval Research Laboratory / NASA.</Photo><Photo file="17_nrl_two_at_screens.jpg" w={1800} h={1198} alt="The author and Dr. Paul Ray seated in front of screens showing the Fermi sky">With Dr. Paul Ray, my friend and mentor, in front of the Fermi sky. Photo: U.S. Naval Research Laboratory / NASA.</Photo></Pair>
    </Chapter>

    <Chapter id="psr-mystery" kicker="SIXTEEN YEARS LATER" title={<>Still<br/><em>a mystery.</em></>}><div className="ifn-prose">
      <p>It wasn’t a one-off. Fermi saw the system flare again after the 2014 and 2017 periastron passages, and the 2017 flare was bright and changed from day to day.<Cite id="later"/> Sixteen years later there is still no settled explanation for why a pulsar leaving a star’s disk should suddenly shine in gamma rays and almost nothing else. A pulsar diving through a star every 3.4 years is a laboratory nobody could build on Earth, and it is still teaching us.</p>
    </div></Chapter>

    <Chapter id="psr-photons" kicker="THEN AND NOW" title={<>Greedy<br/><em>for photons.</em></>}><div className="ifn-prose">
      <p className="ifn-lead">I’ll admit something: I am very greedy when it comes to photons.</p>
      <p>In gamma-ray astronomy you count them one at a time. Each one is caught, timed and traced back to a spot on the sky. A discovery like the one above is a small pile of individual photons, rising slowly out of the background until it can’t be anything else.</p>
      <p>My photography today works the same way. A faint nebula from my backyard is also a pile of photons, collected one sub and one night at a time, because I always want one more. That’s the spirit of this site’s name: one more photon.</p>
      <blockquote>The telescopes are smaller now. The greed is the same.</blockquote>
    </div></Chapter>

    <section id="psr-sources" className="ifn-prose ifn-sources"><p className="blog-eyebrow">SOURCES & ACKNOWLEDGEMENTS</p><h2>Follow the evidence.</h2><ol>{refs.map(([id,title,url,note])=><li id={`psr-ref-${id}`} key={id}><a href={url} target="_blank" rel="noreferrer">{title}</a><p>{note}</p></li>)}</ol><p>Photographs at Parkes and Narrabri: {AUTHOR}, December 2010. Photographs at the Naval Research Laboratory, July 2011: U.S. Naval Research Laboratory / NASA. Orbit diagram and film: NASA’s Goddard Space Flight Center. Thanks to the staff of CSIRO’s Australia Telescope National Facility at Parkes and Narrabri, and to every team in the 2010 campaign.</p></section>
  </main><BlogFooter author={AUTHOR}/></div>
}
