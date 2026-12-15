import {useEffect, useState, type ReactNode} from 'react'
import {BlogHeader, BlogFooter} from './BlogChrome'
import './blog.css'
import './m81-post.css'
import './psr-post.css'
import './homeport-post.css'

const AUTHOR='Dr. Aous Abdo'
export const HOMEPORT_PATH='/blog/two-nights-at-homeport-inn/'
const media='/stories/homeport-inn/'
const FB='https://www.facebook.com/p/Homeport-Inn-Current-River-61578905696357/'
function Photo({file,alt,w,h,children}:{file:string;alt:string;w:number;h:number;children?:ReactNode}) {
  return <figure className={'psr-photo'+(h>w?' psr-tall':'')}><a href={media+file} target="_blank" rel="noreferrer" aria-label={`Open full-size photo: ${alt}`}><img src={media+file} alt={alt} width={w} height={h} loading="lazy" decoding="async"/></a>{children?<figcaption>{children}</figcaption>:null}</figure>
}
const MUSIC=<>Music: “Celestial” by <a href="https://www.scottbuckley.com.au/library/celestial/" target="_blank" rel="noreferrer">Scott Buckley</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>; excerpted, level-adjusted and faded for this film. The musician does not endorse this work.</>
function Pair({children}:{children:ReactNode}) {return <div className="psr-pair">{children}</div>}
function Chapter({id,kicker,title,children}:{id:string;kicker:string;title:ReactNode;children:ReactNode}) {return <section id={id} className="ifn-chapter"><header className="ifn-prose"><p className="blog-eyebrow">{kicker}</p><h2>{title}</h2></header>{children}</section>}

export function HomeportPost() {
  const [copied,setCopied]=useState(false)
  useEffect(()=>{document.title='Two nights at Homeport Inn — One More Photon'},[])
  const share=async()=>{try{if(navigator.share)await navigator.share({title:'Two nights at Homeport Inn',url:location.href});else{await navigator.clipboard.writeText(location.href);setCopied(true)}}catch{setCopied(false)}}
  return <div className="blog-root ifn-post psr-post hp-post"><a className="skip-link" href="#hp-article">Skip to article</a><BlogHeader article author={AUTHOR}/><main id="hp-article">
    <header className="ifn-hero"><div><a className="ifn-back" href="/blog/">The blog</a><p className="blog-eyebrow">OBSERVING TRIP / THE MISSOURI OZARKS</p><h1>Two nights<br/>at Homeport<br/><em>Inn.</em></h1><p className="ifn-deck">Cows, a campfire, and a Bortle 2 sky on the Current River.</p><p className="ifn-standfirst">The Missouri Ozarks, near the Current River, 10–12 December 2026.</p><p className="ifn-byline">By {AUTHOR}<br/><time dateTime="2026-12-14">14 December 2026</time> · 6 minute read</p><div className="ifn-actions"><button onClick={()=>void share()}>{copied?'Link copied':'Share article'}</button><button onClick={()=>window.print()}>Print article</button></div></div><figure><a href={media+'01_house.jpg'} target="_blank" rel="noreferrer" aria-label="Open the photo of the farmhouse"><img src={media+'01_house.jpg'} alt="Homeport Inn, a white farmhouse under a blue sky with clouds" width="1800" height="832" fetchPriority="high"/></a><figcaption>The farmhouse on the afternoon I arrived, 10 December.</figcaption></figure></header>
    <dl className="ifn-facts"><div><dt>The sky</dt><dd>Bortle 2</dd></div><div><dt>Telescopes in the field</dt><dd>Five</dd></div><div><dt>Exposures collected</dt><dd>About 60 hours</dd></div><div><dt>The moon</dt><dd>Under 10 % lit</dd></div></dl>
    <nav className="ifn-jump" aria-label="In this article"><a href="#hp-film">The film</a><a href="#hp-farm">The farm</a><a href="#hp-telescopes">Five telescopes</a><a href="#hp-night">The night</a><a href="#hp-sky">What the sky gave us</a><a href="#hp-tour">The farm tour</a><a href="#hp-go">If you go</a></nav>

    <section className="ifn-opening"><div className="ifn-prose"><p className="ifn-lead">I booked two nights at Holly’s farm for one reason: the sky.</p><p>On the light-pollution maps this corner of the Missouri Ozarks is a Bortle 2 sky, about as dark as skies get in most of the country, and the farm has a wide open field to set up in.</p><p>I came for the sky. I left talking about the people, the cows and the hamburger meat.</p></div>
      <figure id="hp-film" className="psr-photo hp-film"><video controls playsInline preload="metadata" poster={media+'film-poster.jpg'} aria-label="Film: two nights at Homeport Inn, the farm, the telescopes at dusk, the night sky and the thirteen finished astrophotographs" width={1280} height={720}><source src={media+'homeport-inn-film.mp4'} type="video/mp4"/></video><figcaption>The film of the trip: the farm, the telescopes, the night, and the pictures (2 min 3 s, with music). {MUSIC} <a href={media+'homeport-inn-film-vertical.mp4'} download>Download the vertical version for phones</a>.</figcaption></figure>
    </section>

    <Chapter id="hp-farm" kicker="HOMEPORT INN" title={<>The<br/><em>farm.</em></>}><div className="ifn-prose">
      <p>Homeport Inn is a white farmhouse on a working cattle farm near the Current River. There is a little white gazebo with a bell on top, with a grill and plenty of chairs under it, an old stone well, and behind it all a big, quiet field with a fire ring in the middle. Everything is clean, tidy and cared for, the way a place only looks when its owners love it.</p>
    </div>
      <Photo file="02_house_and_gazebo.jpg" w={1800} h={832} alt="The white farmhouse and the white gazebo with a bell on top">The house and the gazebo.</Photo>
      <Photo file="03_porch.jpg" w={1800} h={832} alt="Under the gazebo, with a grill and stacked chairs">Under the gazebo.</Photo>
      <Photo file="04_field_firering.jpg" w={1800} h={832} alt="A wide field behind the house with a stone fire ring and wooded hills">The field, the fire ring, and a horizon low enough to see the sky almost to the ground.</Photo>
      <Photo file="05_well.jpg" w={832} h={1800} alt="An old stone well with a wooden roof">The well.</Photo>
    </Chapter>

    <Chapter id="hp-telescopes" kicker="THE SETUP" title={<>Five telescopes<br/><em>in a field.</em></>}><div className="ifn-prose">
      <p>An astrophotographer travels heavy. By dusk on the first night I had five telescopes set up in the field, each with its own camera:</p>
      <ul className="ifn-results"><li>a <strong>Celestron C11 with a HyperStar</strong> lens, which turns an 11-inch telescope into a very fast f/1.9 camera;</li><li>an <strong>FLT120</strong> refractor with a ZWO ASI4400MC camera;</li><li>two small Askar refractors, the <strong>SQA55</strong> and the <strong>SQA85</strong> (the SQA85 with a monochrome ASI6200MM camera and a filter wheel);</li><li>and a <strong>Celestron Origin</strong>, a smart telescope that runs itself.</li></ul>
    </div>
      <Photo file="06_rigs_at_dusk.jpg" w={832} h={1800} alt="Several telescopes on tripods in the field at dusk">The telescopes in the field at dusk on 10 December.</Photo>
      <Pair><Photo file="07_house_at_dusk.jpg" w={832} h={1800} alt="The farmhouse at dusk with its lights on">The house at dusk, a few minutes later.</Photo><Photo file="08_mount.jpg" w={832} h={1800} alt="A white refractor on a red mount and tripod">One of the refractors on its mount.</Photo></Pair>
      <div className="ifn-prose"><p>Each one is pointed at a different part of the sky and takes picture after picture, all night, tracking the stars as they turn overhead. My job after dark is mostly to check on them, fix whatever goes wrong, and stay warm.</p></div>
    </Chapter>

    <Chapter id="hp-night" kicker="AFTER DARK" title={<>The<br/><em>night.</em></>}><div className="ifn-prose">
      <p>Staying warm was easy. There was a fire.</p>
    </div>
      <Photo file="09_campfire.jpg" w={1350} h={1800} alt="A campfire burning in the fire ring">The fire, the first evening.</Photo>
      <div className="ifn-prose"><p>And then the sky came out. The moon was a thin crescent, under 10 % lit, and it set early in the evening on both nights, leaving the rest of the night fully dark. Once your eyes adjust, you see what a sky like this really means: so many stars that the familiar constellations get lost among them, and the Milky Way arching right over the house.</p></div>
      <Photo file="10_gazebo_stars.jpg" w={832} h={1800} alt="The gazebo lit red under a starry sky">The gazebo under the stars. The red glow is red light, which astronomers use because it keeps your eyes dark-adapted.</Photo>
      <Pair><Photo file="11_tree_milkyway.jpg" w={1350} h={1800} alt="A tree by the porch under the Milky Way">The tree by the porch, and the Milky Way behind it.</Photo><Photo file="12_firering_stars.jpg" w={1350} h={1800} alt="The fire ring and the well under a starry sky, with the fire still burning">The field after dark, with the fire still going.</Photo></Pair>
      <Photo file="13_milkyway.jpg" w={1350} h={1800} alt="The Milky Way over the farm, with a tree at the edge">The Milky Way from the yard, on a phone.</Photo>
      <div className="ifn-prose">
        <p>The cameras measure the sky too. The background I recorded here was as dark as at Seneca Rocks in West Virginia, where I imaged two nights earlier, and just as dark on the second night here as on the first. That darkness is what lets faint things show up: dust clouds, the outer arms of galaxies, gas that glows too weakly to see from a town.</p>
        <p>Around nine on the first evening, the Andromeda Galaxy came up on the tablet at one of the telescopes, its dust lanes already showing. Seeing that, in a field in Missouri with a fire crackling behind me, is why I do this.</p>
      </div>
      <Photo file="14_andromeda_on_tablet.jpg" w={832} h={1800} alt="The Andromeda Galaxy appearing live on a tablet screen in red light">Andromeda, live on the tablet.</Photo>
    </Chapter>

    <Chapter id="hp-sky" kicker="THE PICTURES" title={<>What the sky<br/><em>gave us.</em></>}><div className="ifn-prose">
      <p>Over the two nights the five telescopes collected about 60 hours of exposures. These are the finished pictures made only from those two nights at the farm.</p>
    </div>
      <Photo file="f1_m31.jpg" w={2000} h={1337} alt="The Andromeda Galaxy, M31, with its companions M32 and M110">The <strong>Andromeda Galaxy</strong> (M31), our nearest big neighbour, 2.5 million light-years away. 3.0 hours, Celestron C11 + HyperStar.</Photo>
      <Photo file="f2_m33.jpg" w={2000} h={1405} alt="The Triangulum Galaxy, M33">The <strong>Triangulum Galaxy</strong> (M33), a face-on spiral with pink star-forming regions in its arms. 7.3 hours over both nights, FLT120.</Photo>
      <Photo file="f3_leo_triplet.jpg" w={2000} h={1333} alt="The Leo Triplet: M65, M66 and NGC 3628">The <strong>Leo Triplet</strong>: three galaxies, M65, M66 and the edge-on NGC 3628, about 35 million light-years away. 1.7 hours in the early morning, FLT120.</Photo>
      <Photo file="f4_ngc1333.jpg" w={2000} h={1327} alt="NGC 1333 and the dust of the Perseus molecular cloud">The reflection nebula <strong>NGC 1333</strong> and the dust around it, a nursery where new stars are forming in Perseus. 1.9 hours, FLT120.</Photo>
      <Photo file="f5_taurus.jpg" w={1665} h={2000} alt="The Taurus dark clouds, Heiles Cloud 2">The <strong>Taurus dark clouds</strong> (Heiles Cloud 2): cold dust that blocks the stars behind it. Only a sky this dark shows it at all. 9.8 hours over both nights, Celestron C11 + HyperStar.</Photo>
      <Photo file="f6_cone.jpg" w={1888} h={2000} alt="The Cone Nebula and the Christmas Tree Cluster, NGC 2264">The <strong>Cone Nebula and the Christmas Tree Cluster</strong> (NGC 2264), a fitting one for December. 3.6 hours, Celestron Origin.</Photo>
      <Photo file="f7_jellyfish.jpg" w={2000} h={1325} alt="The Jellyfish Nebula, IC 443">The <strong>Jellyfish Nebula</strong> (IC 443), the shell of a star that exploded thousands of years ago. Just 36 minutes, shot in the last darkness before dawn on 11 December. Celestron C11 + HyperStar.</Photo>
      <div className="ifn-prose"><p>The other telescopes spent their nights on longer projects, so the farm’s hours now sit inside pictures that also hold nights from other dark sites. These pictures include the farm too:</p></div>
      <Photo file="f9_m31_sqa55.jpg" w={2000} h={1125} alt="The Andromeda Galaxy, M31, on the small refractor">The <strong>Andromeda Galaxy</strong> again, wider, on the little Askar SQA55: 10.1 hours from four nights, one of them at the farm.</Photo>
      <Photo file="f10_m31_ha.jpg" w={1332} h={2000} alt="The Andromeda Galaxy in hydrogen-alpha light">Andromeda once more, in the deep red light of <strong>hydrogen-alpha</strong> only, with a black-and-white camera on the Askar SQA85. 2.8 hours from two nights; the farm’s night was the dark one.</Photo>
      <Photo file="f11_ngc2403.jpg" w={2000} h={1084} alt="The galaxy NGC 2403 in Camelopardalis">The spiral galaxy <strong>NGC 2403</strong> in Camelopardalis, about 10 million light-years away. 18.2 hours from three nights, one of them at the farm, Celestron Origin.</Photo>
      <Photo file="f8_m81_m82.jpg" w={2000} h={1096} alt="M81 and M82 in a field of faint dust">The galaxies <strong>M81 and M82</strong>, with the faint dust of our own galaxy in front of them. Askar SQA55, 4 hours from two nights, 1.65 of them at the farm.</Photo>
      <Photo file="f12_m81_ifn.jpg" w={2000} h={1319} alt="M81 and M82 and the faint dust around them, in black and white">The same pair on the Askar SQA85 with a black-and-white camera, where the faint dust stands out best. 4 hours from the same two nights.</Photo>
      <Photo file="f13_ngc1333_wide.jpg" w={2000} h={1180} alt="The dust of the Perseus molecular cloud around NGC 1333, wide">The <strong>Perseus dust</strong> around NGC 1333, wide, on the Askar SQA55: 25.6 hours from five nights, two of them at the farm.</Photo>
    </Chapter>

    <Chapter id="hp-tour" kicker="THE MORNING AFTER" title={<>A farm<br/><em>tour.</em></>}><div className="ifn-prose">
      <p>On my last morning, Holly and her husband took me on a tour of the farm. They showed me the neighbourhood, the fields, and the herd at feeding time. If you have never had a whole herd of cattle walk up a lane to see whether you brought breakfast, I recommend it.</p>
    </div>
      <Photo file="15_herd.jpg" w={1800} h={832} alt="The herd of cattle walking along a lane across a field">The herd coming to see what we brought.</Photo>
      <Photo file="16_breakfast.jpg" w={1800} h={832} alt="Cows eating breakfast at the trough">Breakfast.</Photo>
      <Photo file="17_feeding.jpg" w={1800} h={832} alt="More of the herd eating at the trough"/>
      <div className="ifn-prose"><p>Before I left, they sent me home with hamburger meat from their own cattle. I am an astronomer, and I have had some good nights under the sky, but I have never been sent home from one with dinner.</p></div>
    </Chapter>

    <Chapter id="hp-go" kicker="ADVICE" title={<>If you are<br/><em>thinking of going.</em></>}><div className="ifn-prose">
      <p>If you photograph the night sky, or you just want to see it the way it should look, go. Bring warm clothes in winter, a red flashlight, and something to sit on by the fire. Check the moon before you book: the two nights I picked were just after new moon, and that made all the difference.</p>
      <p>If you are not into stars at all, go anyway. The house, the farm, the quiet and the hosts are worth the trip on their own.</p>
      <p>You can find Homeport Inn on Facebook: <a href={FB} target="_blank" rel="noreferrer">Homeport Inn Current River</a>.</p>
      <p className="ifn-lead">Thank you, Holly, and thank you to your husband. I will be back.</p>
    </div>
      <Photo file="18_house_morning.jpg" w={1800} h={832} alt="The farmhouse in the morning light">Homeport Inn, Current River, Missouri. <a href={FB} target="_blank" rel="noreferrer">Homeport Inn on Facebook</a>.</Photo>
    </Chapter>

    <section id="hp-credits" className="ifn-prose ifn-sources"><p className="blog-eyebrow">CREDITS</p><p>Photographs and astrophotographs: {AUTHOR}, 10–12 December 2026, at Homeport Inn on the Current River, Missouri. The finished astrophotographs combine every usable exposure of each target; the captions give the total hours and how many of those nights were at the farm. Film music: “Celestial” by Scott Buckley, CC BY 4.0. Thanks to Holly and her husband for their hospitality. <a href={FB} target="_blank" rel="noreferrer">Homeport Inn Current River on Facebook</a>.</p></section>
  </main><BlogFooter author={AUTHOR}/></div>
}
