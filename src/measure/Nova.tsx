import {Section,Eq,Plate,Result,Work,Sources,gaia} from './Parts'
import {NovaLab} from './Tools'
import outburst from './outburst.json'

const month:Record<string,string>={'1211':'Dec 11','1210':'Dec 10','1119':'Nov 19','1005':'Oct 5'}
export function Nova(){
  return <>
    <p className="mm-lead">I can tell you exactly where to look in Andromeda, draw a circle around it and still have trouble persuading you there is a star there.</p>
    <p>It is an extraordinary star. For a few nights in December it was within reach of my telescope. By the time I went looking for it, the best place to see it was on my hard drive.</p>
    <Plate n={1} alt="A negative of M31 with an orange box in the outer disc, enlarged to show a very faint dot.">The little square is about 49 arcminutes from the nucleus. There is more than a full Moon’s width between the centre of the galaxy and the object in the circle.</Plate>
    <p>On December 10 at about 13:52 UTC, Xingming Observatory caught the 2026 eruption of M31N 2008-12a. I had the C11 on Andromeda that evening and the next. I knew about the report when I ran my search. I gave the program the images and let it look over the field without supplying that position.</p>
    <p>Here is the patch you want, enlarged. Keep your eye on the middle and switch back and forth.</p>
    <NovaLab/>
    <Section no="01 / The star" id="return" title="A year is a very short time for a nova">
      <p>In a recurrent nova a dense white dwarf gathers gas from a companion. The gas piles up under enormous gravity. At the base of the layer hydrogen burning runs away. The system flares, ejects material, fades and starts accumulating fuel again. The white dwarf survives.</p>
      <p>For this particular pair the next eruption can come around while I am still deciding what to do with last year’s pictures. A massive white dwarf needs relatively little material to ignite the next layer. A high supply rate helps it get there quickly.</p>
      <Plate n={5} alt="Calendar dates of reported eruptions from 2008 to 2026. The dates range from late August to the end of December.">A point at the top means late in the calendar year. Follow the line down to August 2015 and back up to December 2016. “Annual” gives you the pace. It would make a poor appointment book.</Plate>
      <p>I have two nights of one eruption. The long record and the physics behind it belong to the observers and researchers linked below. My question was narrower. If the next one went off while I happened to be imaging, could I find it among all those other stars?</p>
    </Section>
    <Section no="02 / Subtraction" id="match" title="How do you make a galaxy disappear?">
      <p>On the evening of December 11 I had nineteen three-minute exposures at f/1.9 through a C11 with HyperStar. The middle of the run was around 01:00 UTC on December 12. My November 19 comparison was thirty-three five-minute exposures through a 120 mm refractor with a different camera.</p>
      <p>I took the green samples, calibrated the frames and located the stars against Gaia. I made one stack per night on the same grid, 2.87 arcseconds per pixel. Then I took out the smooth background and used stars common to both nights to match the brightness across the field.</p>
      <p>Now subtract November. If you are expecting a nearly blank image with a single point in it, look at the left panel.</p>
      <Plate n={2} alt="A field of black and white residuals after simple subtraction clears up when the star profiles are matched.">The bright and dark pairs are pieces of the same stars. The circle is in the same place on both sides. The object inside it survives when the other stars fade away.</Plate>
      <p>Two telescopes can put precisely the same total light into a star and distribute it very differently over nine pixels. Subtract the narrower star from the wider one and you leave a hole with a bright rim. I tried a Gaussian blur. On another pair of images that simple choice gave me more than three thousand apparent fadings.</p>
      <p>I needed the stars to tell me how one image should be blurred. I took about 1,100 of them and fitted a little 11 by 11 array of weights. Slide that array over the sharper image. At each position replace the centre pixel with a weighted sum of its neighbours. Now the two telescopes draw much more nearly the same star.</p>
      <Work title="What the subtraction and the detection actually do">
        <p>Call the background-subtracted images N for new and R for reference. For the case where the reference is sharper, let s be a smooth scale factor across the field and K the fitted array, or convolution kernel. With intensities in the same units the difference has the form</p>
        <Eq tex="D(x,y)=N(x,y)-s(x,y)\sum_{u,v}K_{uv}R(x-u,y-v)"/>
        <p>If the new image is sharper I blur that side instead. I look for light distributed like a star in D. I estimate the noise from differences between half-night stacks and add an allowance for leftover light around stars. The bright, smooth centre of Andromeda and the core of a bright star cause different problems.</p>
        <p>I required a signal at least five times the estimated noise in the full difference and at least 2.5 times in both half-night checks. I excluded bright stars, strong reference sources and the margins of the overlap. Those margins are wide, about 25 star widths, because small alignment and coverage problems there produced convincing impostors.</p>
      </Work>
    </Section>
    <Section no="03 / Four searches" id="tests" title="Change the old photograph too">
      <p>My best December night against November gave me 82 new points of light. I could check the other December night for the same objects, but there is a trap. Suppose a bad patch in November looks a little too dark. Every December image I subtract it from will appear to have a new star in exactly that spot.</p>
      <p>So I changed November to October as well. The table shows every pairing. The last two columns measure the signal at the position of the nova in units of the estimated noise.</p>
      <table className="mm-table">
        <caption>How often did the same source come back?</caption>
        <thead><tr><th scope="col">New</th><th scope="col">Old</th><th scope="col">Candidates</th><th scope="col">Full</th><th scope="col">Halves</th></tr></thead>
        <tbody>{outburst.records.map(([d,r,n,s,a,b])=><tr key={String(d)+r}><th scope="row">{month[d]}</th><td>{month[r]}</td><td>{n}</td><td>{Number(s).toFixed(1)}</td><td>{Number(a).toFixed(1)} / {Number(b).toFixed(1)}</td></tr>)}</tbody>
      </table>
      <p>These are overlapping checks. The rows share images and the halves share a reference. Multiplying four probabilities together would give a very misleading impression of the evidence.</p>
      <Plate n={3} alt="Eighty-two initial candidates fall to seven with the second reference and one when both December nights are required.">I matched lists within three pixels. Seven of the 82 reappeared when I changed the reference. Requiring a match on the other December night against both references left just one.</Plate>
      <Result>The surviving point lay 0.4 pixel from the published position of M31N 2008-12a.</Result>
      <p>That is about 1.1 arcseconds. On December 11 I measure magnitude 18.73 on a green-channel scale tied to Gaia G. Neither a standard V nor a standard R filter was involved. I would quote it as <strong>about 18.7</strong>.</p>
      <p>The other December night deserves an asterisk. The trial reduction mixed exposures of 5, 10 and 180 seconds and used a ten-second dark frame for all of them. A dark frame measures the signal the camera adds by itself. It needs to match. I use that night to ask whether the source comes back. I would never infer a precise fading rate from the difference between those rows.</p>
    </Section>
    <Section no="04 / A missing star" id="depth" title="Where could I have missed another one?">
      <p>I put artificial novae into the December 11 comparison with November, 300 at a time in four runs. I knew how bright they were and where I had placed them. Now I could ask how many came back through the search.</p>
      <Plate n={4} alt="The nova before and after subtraction, and recovery fractions for 1,200 artificial stars in three regions of Andromeda.">Follow the halfway line in the lower panel. In the outer disc the single comparison recovers half the planted sources at about magnitude 19.4. In the bulge the crossing is at 18.2. The real nova is marked by the vertical line.</Plate>
      <p>That 1.2 magnitude difference is a factor of three in light. Move the same eruption into the glow of the bulge and the odds of recovering it get much worse. Requiring every comparison to agree costs more. I estimate a halfway point near 18.9 in the outer disc and 17.6 in the bulge for the four-way search. Those last numbers are estimates from the single tests.</p>
      <p>The test only applies where I allowed the search to run. In the outer disc I could use about 65% of the area inside the galaxy’s conventional outline. A nova behind a bright star mask has no chance at all.</p>
      <p>If you photographed M31 around December 10 to 13, try making a stack of just one night. Compare it with an autumn night that reaches magnitude 19. Look at <strong>00ʰ 45ᵐ 28.8ˢ, +41° 54′ 10″</strong> (J2000). Check both halves before getting excited. Then try a different old photograph.</p>
      <p>For a second experiment, stay with the same galaxy and shorten the interval between pictures to two minutes. This time watch <a href="/blog/eclipses-in-front-of-andromeda/">the stars in front of it</a>.</p>
    </Section>
    <Sources links={[
      ['https://www.astronomerstelegram.org/?read=18191','Xingming Observatory · ATel 18191','The discovery report for the 2026 eruption. My result is an archival recovery of that event.'],
      ['https://arxiv.org/abs/2310.06586','Basu and colleagues · Multiple eruptions','Optical, ultraviolet and X-ray observations of the 2017–2022 events, with a history of the earlier eruptions.'],
      ['https://arxiv.org/abs/2505.10431','Banerjee and colleagues · Infrared spectra','The 2024 eruption, observed in the infrared.'],
      ['https://www.astronomerstelegram.org/?read=17511','The Astronomer’s Telegram · 2025 eruption','The preceding season’s detection.'],gaia
    ]}><p>The colour picture combines two December nights. The finder and signal measurement use the December 11 observing night alone. I used dates at the start of each observing night in the table. All four subtractions use the same part of the HyperStar pixel grid.</p></Sources>
  </>
}
