import {useEffect, useRef, useState, type ReactNode, type RefObject} from 'react'
import {BlogHeader, BlogFooter} from './BlogChrome'
import {SunnySky, type SkyCard} from './SunnySky'
import './blog.css'
import './m81-post.css'
import './psr-post.css'
import './sunny-post.css'

const AUTHOR='Dr. Aous Abdo'
const TITLE='I came for the stars. I found Sunny.'
export const SUNNY_PATH='/blog/i-came-for-the-stars-i-found-sunny/'
const media='/stories/sunny/'
const room=(id:string)=>`https://www.airbnb.com/rooms/${id}`
const SCENIC=room('1841025933738006176')
const HOST='https://www.airbnb.com/users/profile/1470672562152092737'
const bin=(id:string)=>`https://app.astrobin.com/i/${id}`

const HOMES=[
  {name:'Death Valley Scenic Stay',facts:'New · sleeps 4 · two bedrooms',note:'The one in these pictures',href:SCENIC},
  {name:'Death Valley Whispering Stars',facts:'Sleeps 2 · one bedroom · 4.95 stars',href:room('1549556053112138264')},
  {name:'Desert Dreamscape: Stargazers Near Death Valley',facts:'4.98 stars',href:room('1510507745892949167')},
  {name:'Renovated near Death Valley, large yard',facts:'Sleeps 4 · two bedrooms · 4.99 stars',href:room('1310383437997982200')},
  {name:'Near Death Valley, large outdoor space',facts:'Sleeps 4 · two bedrooms · 4.98 stars',href:room('1342358362603656411')},
  {name:'Updated near Death Valley, large outdoor space',facts:'Sleeps 4 · two bedrooms · 4.95 stars',href:room('1371483815459639829')},
]
type Wall={id:string;file:string;w:number;h:number;name:string;text:string;href?:string;alt:string;big?:boolean;half?:boolean}
const WALL:Wall[]=[
  {id:'m31',file:'andromeda',w:2400,h:1349,big:true,name:'The Andromeda Galaxy',text:'The nearest big galaxy to ours, 2.5 million light-years away. Two telescopes, several nights on the East Coast.',href:bin('hae74k'),alt:'The Andromeda Galaxy with its two companion galaxies in a field of stars'},
  {id:'m42',file:'orion',w:1800,h:1629,half:true,name:'The Orion Nebula and the Running Man',text:'A place where stars are being born right now. Seven nights, from my balcony at home all the way to Arizona.',href:bin('trxjqj'),alt:'The Orion Nebula in bright pink and red, with the Running Man nebula beside it'},
  {id:'horse',file:'horsehead',w:1900,h:1271,half:true,name:'The Horsehead and the Flame',text:'A dark cloud in the shape of a horse, in front of glowing hydrogen. Three hours in Virginia.',href:bin('rkda4c'),alt:'The dark Horsehead against red hydrogen, with the Flame Nebula below on the left'},
  {id:'m45',file:'pleiades',w:1900,h:1252,name:'The Pleiades',text:'The Seven Sisters, about 440 light-years away, lighting up the dust they are passing through. West Virginia.',href:bin('g5zenp'),alt:'The Pleiades star cluster wrapped in blue dust'},
  {id:'squid',file:'squid',w:1900,h:1250,name:'The Flying Bat and the Squid',text:'One of the faintest things I have ever photographed; nobody knew the Squid was there until 2011. Virginia.',href:bin('wx8peh'),alt:'A blue-green squid-shaped cloud inside red gas'},
  {id:'trunk',file:'elephants-trunk',w:1900,h:1269,name:'The Elephant’s Trunk',text:'A pillar of dust with a young star inside its head, in the colours of the Hubble palette. Maryland and Virginia.',href:bin('kr4jxj'),alt:'The Elephant’s Trunk, a dark pillar in green, blue and gold gas'},
  {id:'rosette',file:'rosette',w:1900,h:1225,name:'The Rosette',text:'Hot young stars have blown a hole in the middle of their own cloud. Arizona, four nights before I met Sunny.',href:bin('fhgrcb'),alt:'The Rosette Nebula, a red rose of gas with a dark centre'},
  {id:'m33',file:'triangulum',w:1900,h:1066,name:'The Triangulum Galaxy',text:'A whole galaxy of young blue stars, about 2.7 million light-years away. Maryland and Virginia.',href:bin('jg99qw'),alt:'The Triangulum Galaxy, a loose blue spiral'},
  {id:'iris',file:'iris-ghost',w:1900,h:1088,name:'The Iris and the Ghost',text:'A blue flower of dust and starlight, with a small brown ghost for company. Three telescopes, put together.',href:bin('sq0j61'),alt:'The blue Iris Nebula in a wide field of brown dust, with the small Ghost Nebula beside it'},
  {id:'monkey',file:'monkey-head',w:1900,h:1148,name:'The Monkey Head',text:'Glowing hydrogen in Orion, about 6,400 light-years away. One night in West Virginia.',href:bin('4r3jf6'),alt:'The Monkey Head Nebula, an orange cloud of gas'},
  {id:'pacman',file:'pacman',w:1900,h:976,name:'The Pacman',text:'Photographed, like the ones from Sunny’s yard, under a full Moon. Virginia.',href:bin('v6d22z'),alt:'The Pacman Nebula, an orange cloud with a dark mouth'},
  {id:'cocoon',file:'cocoon',w:1900,h:1227,name:'The Cocoon',text:'A small pink nebula at the end of a long river of dust. Virginia and West Virginia.',href:bin('8ebubo'),alt:'The pink Cocoon Nebula at the end of a dark dusty lane'},
  {id:'perseus',file:'perseus',w:1900,h:1263,half:true,name:'The Clouds of Perseus',text:'Newborn stars hidden in brown dust, about 1,000 light-years away. West Virginia.',href:bin('wh908u'),alt:'A small blue nebula among orange and brown dust clouds'},
  {id:'cepheus',file:'cepheus',w:1900,h:1296,half:true,name:'The Clouds of Cepheus',text:'Cold dust, lit only by the glow of the Milky Way. West Virginia.',href:bin('w776xv'),alt:'Golden brown dust clouds across a field of stars'},
]
const CARDS:Record<string,SkyCard>={
  thor:{img:media+'thors-helmet.jpg',title:'Thor’s Helmet',text:'A bubble of gas blown by one massive star near the end of its life. 2.4 hours of light from Sunny’s yard.',href:bin('oruajy')},
  owl:{img:media+'owl-and-galaxy.jpg',title:'The Owl and the galaxy M108',text:'A dying star in our own galaxy, and a whole other galaxy beside it. Taken from Sunny’s yard before dawn.',href:bin('hpzn6r')},
  m81:{img:media+'m81-m82.jpg',title:'M81 and M82',text:'The red hydrogen glow was photographed from Sunny’s yard, the starlight in Texas a week earlier.',href:bin('8fds20')},
  heart:{img:media+'heart.jpg',tall:true,title:'The Heart, for Sunny',text:'Photographed the same night at Death Valley Observatories, while three more telescopes stood in Sunny’s yard.'},
  soul:{img:media+'heart-and-soul.jpg',title:'The Heart and the Soul',text:'Two nebulae side by side: the Heart on the right, the Soul on the left. The same night, 2.7 miles away.'},
  ...Object.fromEntries(WALL.map(w=>[w.id,{img:media+'wall/'+w.file+'.jpg',full:media+w.file+'.jpg',title:w.name,text:w.text,href:w.href}])),
}

function Pic({file,alt,w,h,children,cls=''}:{file:string;alt:string;w:number;h:number;children?:ReactNode;cls?:string}) {
  return <figure className={'sn-pic '+cls}><a href={media+file+'.jpg'} target="_blank" rel="noreferrer" aria-label={`Open full-size picture: ${alt}`}><img src={media+file+'.jpg'} alt={alt} width={w} height={h} loading="lazy" decoding="async"/></a>{children?<figcaption>{children}</figcaption>:null}</figure>
}
function Chapter({id,kicker,title,children}:{id:string;kicker:string;title:ReactNode;children:ReactNode}) {return <section id={id} className="ifn-chapter sn-chapter"><header className="ifn-prose"><p className="blog-eyebrow">{kicker}</p><h2>{title}</h2></header>{children}</section>}

/** The yard at sunrise as a slow, silent loop. It stays a still picture for anyone who asks for less motion. */
function Hero({children}:{children:ReactNode}) {
  const [tall]=useState(()=>window.matchMedia('(max-aspect-ratio: 4/5)').matches), [still]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches), v=useRef<HTMLVideoElement>(null), kind=tall?'tall':'wide'
  useEffect(()=>{const el=v.current; if(!el)return; el.muted=true; void el.play().catch(()=>undefined)},[])
  return <header className="sn-hero">
    <picture><source media="(max-aspect-ratio: 4/5)" srcSet={media+'hero-tall.jpg'}/><img className="sn-hero-bg" src={media+'hero-wide.jpg'} alt="Three telescopes behind a white fence at sunrise, with the desert and mountains beyond" width="1920" height="1080" fetchPriority="high"/></picture>
    {still?null:<video ref={v} className="sn-hero-bg" src={media+`hero-${kind}.mp4`} poster={media+`hero-${kind}.jpg`} muted loop playsInline autoPlay preload="auto" aria-hidden="true" tabIndex={-1}/>}
    <div className="sn-hero-in">{children}</div></header>
}

/** The film, in the shape of the screen: tall on a phone held upright, wide everywhere else. */
function Film({player}:{player:RefObject<HTMLVideoElement|null>}) {
  const [tall]=useState(()=>window.matchMedia('(max-width: 760px) and (max-aspect-ratio: 4/5)').matches)
  const wideFile=media+'for-sunny.mp4'
  const tallFile=media+'for-sunny-vertical.mp4'
  return <figure id="sn-film" className={`sn-film${tall?' is-tall':''}`}>
    <video ref={player} controls playsInline preload="metadata"
      poster={media+(tall?'film-poster-tall.jpg':'film-poster.jpg')}
      aria-label="For Sunny, a one-minute film with music"
      width={tall?1080:1920} height={tall?1920:1080}>
      <source src={tall?tallFile:wideFile} type="video/mp4"/>
    </video>
    <figcaption>One minute, with music made for this film. <a href={tallFile} download>Save for phones</a> · <a href={wideFile} download>Save widescreen</a></figcaption>
  </figure>
}

export function SunnyPost() {
  const player=useRef<HTMLVideoElement>(null)
  function playFilm() {
    const film=player.current
    if(!film)return
    film.scrollIntoView({behavior:'instant',block:'center'})
    film.focus({preventScroll:true})
    // Start in the tap handler so mobile playback keeps its user gesture.
    // The decorative header loop stays muted. Native controls remain available.
    film.muted=false
    void film.play().catch(()=>film.focus({preventScroll:true}))
  }
  const [copied,setCopied]=useState(false)
  useEffect(()=>{document.title=`${TITLE} — One More Photon`},[])
  const share=async()=>{try{if(navigator.share)await navigator.share({title:TITLE,url:location.href});else{await navigator.clipboard.writeText(location.href);setCopied(true)}}catch{setCopied(false)}}
  return <div className="blog-root ifn-post psr-post sn-post"><a className="skip-link" href="#sn-article">Skip to article</a><BlogHeader article author={AUTHOR}/><main id="sn-article">
    <Hero><div><p className="blog-eyebrow">A thank-you / Amargosa Valley, Nevada</p><h1>I came for the stars.<br/>I found <em>Sunny.</em></h1></div><div><p className="ifn-deck">Three telescopes, a full Moon, and a host who cooked me dinner.</p><p className="ifn-byline">By {AUTHOR} · <time dateTime="2026-12-27">27 December 2026</time> · 6 minute read</p><div className="ifn-actions"><button className="sn-play" type="button" aria-controls="sn-film" onClick={playFilm}>Play film with sound</button><button onClick={()=>void share()}>{copied?'Link copied':'Share'}</button></div></div></Hero>
    <dl className="ifn-facts"><div><dt>Telescopes in her yard</dt><dd>Three</dd></div><div><dt>The Moon</dt><dd>Full</dd></div><div><dt>Dinner</dt><dd>Homemade</dd></div><div><dt>Breakfast</dt><dd>Homemade too</dd></div></dl>

    <section className="ifn-opening sn-opening"><div className="ifn-prose"><p className="ifn-lead"><span>This is a thank-you note.</span> <span>It happens to have galaxies in it.</span></p><p>Two days before Christmas I drove into Amargosa Valley, Nevada, with a car full of telescopes and one thing on my mind: the desert sky on the edge of Death Valley.</p><p>The sky was wonderful. But when I tell people about that trip, I don’t start with the sky. I start with Sunny.</p></div>
      <Film player={player}/>
    </section>

    <Chapter id="sn-door" kicker="The welcome" title={<>She opened<br/><em>her door.</em></>}><div className="ifn-prose">
      <p>Sunny is a host on Airbnb. Before I had even arrived, she told me I could check in early, and that breakfast was on her.</p>
      <p>Her place sits in the open desert: a red door, a porch with a table on it, prickly pear heavy with fruit, and an agave as tall as the garden wall. On the other side there is a fenced yard, and past the fence there is only desert, all the way to the mountains.</p>
    </div>
      <div className="sn-duo"><Pic file="door" w={1267} h={1900} alt="A low desert house with a red front door behind prickly pear and agave"/><Pic file="cactus" w={1267} h={1900} alt="Red prickly pear fruit and a large agave in front of the house"/></div>
      <Pic file="porch" w={2000} h={1124} alt="The porch in the afternoon sun, with a table and chairs, wicker lanterns and a stone wall" cls="sn-wide">The porch on Christmas afternoon.</Pic>
    </Chapter>

    <Chapter id="sn-dinner" kicker="The kindness" title={<>Then she cooked me<br/><em>dinner.</em></>}><div className="ifn-prose">
      <p className="ifn-lead"><span>Most hosts give you a door code.</span> <span>Sunny gave me dinner.</span></p>
      <p>She cooked for me. She made me breakfast. On Christmas Eve there was food waiting for me again. Whenever I needed something she helped, and she did it as if it were the most natural thing in the world. She even offered to let me stay for free.</p>
      <p>None of that comes with a booking. It comes with Sunny.</p>
    </div>
      <div className="sn-duo"><Pic file="dinner-table" w={1267} h={1900} alt="A round table and chairs on the covered porch, lit by the last sun"/><Pic file="kitchen-table" w={1200} h={1800} alt="The dining table with the kitchen behind it"/></div>
      <p className="sn-words"><span>Humble.</span> <span>Down to earth.</span> <em>Kind.</em></p>
      <div className="ifn-prose"><p>She is the most humble, down-to-earth, genuinely nice person I have met on the road. An amazing lady. I had nothing to give that could match it, so I offered what I have: if anything with a computer in it ever gives her trouble, she can call me. And I promised her this post.</p></div>
    </Chapter>

    <Chapter id="sn-house" kicker="Death Valley Scenic Stay" title={<>One of her<br/><em>six homes.</em></>}><div className="ifn-prose">
      <p>On Christmas afternoon, with the sun low, I went back to photograph one of her homes for this post. It is called Death Valley Scenic Stay: two bedrooms, room for four, a real kitchen, a coffee corner against a wall of wooden planks, and a covered porch that looks out over the desert.</p>
    </div>
      <div className="sn-bento">
        <Pic cls="b1" file="living" w={1200} h={1800} alt="Living room with a leather sofa, bright cushions and afternoon light on the wall"/>
        <Pic cls="b2" file="coffee" w={1200} h={1800} alt="Coffee corner with green cabinets against a wall of coloured wooden planks"/>
        <Pic cls="b3" file="patio" w={1900} h={1068} alt="Private patio with outdoor sofas beside the house"/>
        <Pic cls="b4" file="bedroom" w={1200} h={1800} alt="Bedroom with a dark wooden bed and two flower pictures"/>
        <Pic cls="b5" file="bedroom-2" w={1200} h={1800} alt="Second bedroom with a lamp and wall art"/>
      </div>
      <Pic cls="sn-wide sn-tight" file="view" w={2000} h={1124} alt="View over the white fence to open desert and distant mountains"/>
      <p className="sn-cta"><a href={SCENIC} target="_blank" rel="noreferrer">See Death Valley Scenic Stay on Airbnb</a></p>
    </Chapter>

    <Chapter id="sn-town" kicker="And that is not all" title={<>Six homes, a kitchen,<br/><em>a market.</em></>}><div className="ifn-prose">
      <p>While she was cooking for me, Sunny was also running six homes on Airbnb, a kitchen and a market in town. I don’t know when she sleeps.</p>
      <p>Her guests have given her 4.97 stars out of 5 over 463 reviews. She is a Superhost, she speaks English and Chinese, and every one of her homes is in Amargosa Valley, on the edge of Death Valley.</p>
    </div>
      <ul className="sn-homes">{HOMES.map(h=><li key={h.href}><a href={h.href} target="_blank" rel="noreferrer"><strong>{h.name}</strong><span>{h.facts}</span>{h.note?<i>{h.note}</i>:null}<b>See it on Airbnb</b></a></li>)}</ul>
      <div className="sn-kitchen"><p className="blog-eyebrow">In town</p><h3>Sunny’s <em>Kitchen</em></h3><p>Inside Martell Market in Amargosa Valley. If you are in town and hungry, that is where I would go. Check the hours before you drive.</p></div>
    </Chapter>

    <Chapter id="sn-night" kicker="December 23, after dark" title={<>Three telescopes<br/><em>in her yard.</em></>}><div className="ifn-prose">
      <p>I set up three telescopes inside her fence: a Celestron C11 with a HyperStar lens, a William Optics FLT120, and a small Celestron Origin.</p>
      <p>The Moon was full. That is usually the night an astronomer stays in bed, because moonlight washes out everything faint. So I used filters that let through little more than the light of glowing gas, the deep red of hydrogen and the blue-green of oxygen, and keep out most of the Moon.</p>
      <p>They worked until dawn. More than eleven hours of light from that yard went into the pictures below. And then, at a quarter to seven in the morning, the sky did this.</p>
    </div>
      <Pic file="yard-sunrise" w={1402} h={2100} alt="Three telescopes in the yard under an orange and pink sunrise" cls="sn-poster">Sunny’s yard, December 24, 6:46 AM.</Pic>
      <div className="sn-trio"><Pic file="c11" w={1042} h={1900} alt="The Celestron C11 on its red pier at sunrise">The C11.</Pic><Pic file="pink-sky" w={1269} h={1900} alt="Pink clouds above the telescopes">All three.</Pic><Pic file="flt120" w={1269} h={1900} alt="The white FLT120 refractor at sunrise">The FLT120.</Pic></div>
    </Chapter>

    <Chapter id="sn-pictures" kicker="What her sky gave me" title={<>Taken from<br/><em>her yard.</em></>}>
      <Pic file="thors-helmet" w={2200} h={1760} alt="Thor’s Helmet, a blue-green bubble of gas with wings" cls="sn-wide"><strong>Thor’s Helmet.</strong> A bubble of gas blown by one massive star near the end of its life, some 12,000 to 16,000 light-years away. 2.4 hours of light, every minute of it from Sunny’s yard. <a href={bin('oruajy')} target="_blank" rel="noreferrer">On AstroBin</a>.</Pic>
      <Pic file="owl-and-galaxy" w={2200} h={1375} alt="The round blue-green Owl Nebula on the left and the galaxy M108 on the right" cls="sn-wide"><strong>The Owl and the galaxy.</strong> On the left the Owl Nebula, a shell of gas thrown off by a dying star in our own galaxy. On the right M108, a whole other galaxy, at least ten thousand times farther away. An hour and three quarters of light from Sunny’s yard, before dawn. <a href={bin('hpzn6r')} target="_blank" rel="noreferrer">On AstroBin</a>.</Pic>
      <div className="sn-duo sn-flat"><Pic file="owl" w={1000} h={800} alt="Close-up of the Owl Nebula, showing its two dark eyes">The Owl, close up. The dark patches are its eyes.</Pic><Pic file="m108" w={1200} h={960} alt="Close-up of the galaxy M108, seen almost edge-on">M108, seen almost edge-on.</Pic></div>
      <Pic file="m81-m82" w={2200} h={1466} alt="The galaxies M82 on the left, with red gas streaming out of it, and M81 on the right" cls="sn-wide"><strong>Two galaxies, about 12 million light-years away.</strong> I had collected their starlight in Texas a week earlier. The red, hydrogen streaming out of the galaxy on the left, came from Sunny’s yard: five hours of it. <a href={bin('8fds20')} target="_blank" rel="noreferrer">On AstroBin</a>.</Pic>
      <div className="sn-side"><Pic file="thors-helmet-wings-up" w={1069} h={1900} alt="Thor’s Helmet turned so that its wings point up"/><div className="ifn-prose"><p className="ifn-lead">The same helmet, wings up.</p><p>This one is from the smallest telescope in the yard, turned so that the wings point up, the way a helmet should be worn. Most of its light is from Arizona, four nights earlier. The last two hours and twenty minutes are from Sunny’s yard.</p></div></div>
    </Chapter>

    <section id="sn-heart" className="sn-heart"><Pic file="heart" w={1920} h={2400} alt="The Heart Nebula, a heart of red and blue-grey gas"/><div className="sn-heart-in"><p className="blog-eyebrow">The same night, 2.7 miles away</p><h2>This one is<br/><em>for you,</em> Sunny.</h2><p>Two more of my telescopes were working that night at Death Valley Observatories, just down the road. This is what they brought back: the Heart Nebula, a cloud of glowing hydrogen about 7,500 light-years away, hollowed out by the young stars in its middle.</p><p>I finished it the next morning and sent it to her with a short note. This one is for you.</p></div></section>
    <Pic file="heart-and-soul" w={2400} h={1590} alt="The Heart Nebula at upper right and the Soul Nebula at lower left" cls="sn-wide">The <strong>Heart</strong> and its neighbour, the <strong>Soul</strong>: 6.4 hours of light, all from that one night. These are first versions. I am still working on them.</Pic>
    <div className="sn-four"><Pic file="heart-core" w={2000} h={1333} alt="Pillars and young stars in the middle of the Heart"/><Pic file="soul-pillars" w={1800} h={1200} alt="Pillars of gas at the edge of the Soul"/><Pic file="soul-head" w={1800} h={1200} alt="The round head of the Soul Nebula"/><Pic file="fish-head" w={1800} h={1200} alt="The bright Fish Head Nebula with a dark lane"/></div>
    <p className="sn-note">Closer in: the middle of the Heart, pillars and the round head of the Soul, and the Fish Head. The first and the last also hold some light from other nights.</p>

    <Chapter id="sn-roof" kicker="The whole sky that night" title={<>All of this was<br/>over <em>her roof.</em></>}><div className="ifn-prose">
      <p>Lie down in her yard, look straight up, and this is the sky you would have had on December 23: the real stars, the real Moon, and my pictures, each one sitting where the real thing was. Drag the time and watch the night go by.</p>
      <p>The gold rings are the ones I took from Sunny’s yard. The rose rings are the Heart and the Soul, taken the same night 2.7 miles away. The white rings I took on other nights, in other places. They were all above her house that night; my telescopes just weren’t pointed at them.</p>
    </div>
      <SunnySky cards={CARDS}/>
      <div className="sn-wall">{WALL.map(w=><figure key={w.id} className={w.big?'is-big':w.half?'is-half':''}><a href={media+w.file+'.jpg'} target="_blank" rel="noreferrer" aria-label={`Open full-size picture: ${w.name}`}><img src={media+(w.big?'':'wall/')+w.file+'.jpg'} alt={w.alt} width={w.big?w.w:900} height={w.big?w.h:600} loading="lazy" decoding="async"/></a><figcaption><strong>{w.name}</strong>{w.text} <a href={w.href} target="_blank" rel="noreferrer">AstroBin</a></figcaption></figure>)}</div>
    </Chapter>

    <Chapter id="sn-go" kicker="If you go" title={<>Go for the stars.<br/><em>Stay for Sunny.</em></>}><div className="ifn-prose">
      <p>For the darkest sky, come within a few days of new Moon. In 2027 that is around January 7, February 6, March 8, April 6, May 6, June 4, July 3, August 2, August 31, September 29, October 29, November 27 and December 27.</p>
      <p>You don’t need a telescope. Turn off the lights, lie back, and give your eyes twenty minutes. Bring a warm jacket in winter, because desert nights are cold, and a red flashlight, because red light lets your eyes stay used to the dark. From June to September, the bright middle of the Milky Way is in the south after dark.</p>
      <p>And if you meet Sunny, tell her the astronomer says hello.</p>
    </div>
      <p className="sn-cta"><a href={HOST} target="_blank" rel="noreferrer">All of Sunny’s homes on Airbnb</a></p>
    </Chapter>

    <section className="sn-end" aria-label="Thank you"><img src={media+'dawn-valley.jpg'} alt="The first light of dawn over the open desert of Amargosa Valley" width="2400" height="1349" loading="lazy" decoding="async"/><div><p className="sn-thanks">Thank you,<br/><em>Sunny.</em></p><p>I came for the stars, and I will be back.</p></div></section>

    <section id="sn-credits" className="ifn-prose ifn-sources"><p className="blog-eyebrow">Notes and credits</p>
      <p>Photographs and astrophotographs: {AUTHOR}. The yard was photographed at sunrise on December 24, 2026, and the house on the afternoon of December 25. I took a few bits of litter out of the phone pictures, and covered my own reflection in one window with the same window from another of the pictures.</p>
      <p>In the film, the sense of depth when the camera moves is added to still pictures, the stars that rush past are an effect, and the night view of the yard is recreated from the sunrise photograph, with the stars at their true places for 9:45 PM. The music was made for the film with an AI tool, sampled piano and sampled orchestra.</p>
      <p>The sky map is calculated for Amargosa Valley on the night of December 23 to 24, 2026, in Pacific time. Star positions come from the XHIP catalogue through <a href="https://github.com/ofrohn/d3-celestial" target="_blank" rel="noreferrer">d3-celestial</a> by Olaf Frohn.</p>
      <p>Sunny’s ratings, reviews and listings are as Airbnb showed them on December 26 and 27, 2026. Sunny fed me, and I promised her this post. Nobody paid me to write it.</p></section>
  </main><BlogFooter author={AUTHOR}/></div>
}
