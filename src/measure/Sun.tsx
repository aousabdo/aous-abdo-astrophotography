import {Eq,Work,Section,Plate,Result,Sources,gaia,constants} from './Parts'
import {RockFinder,RockLab} from './Tools'

export function Sun(){
  return <>
    <p className="mm-lead">There is a little patch of red dust near the bottom of this photograph where I would like you to look for something you cannot see.</p>
    <p>I pointed two telescopes at the Perseus cloud in December. Each took one short photograph after another. To make the picture at the top, I lined up the stars. Anything bright that visited a pixel for only a few frames stood a good chance of being rejected.</p>
    <p>One of those visitors was an asteroid. When I followed it through the individual exposures, I got a mass for the Sun of <strong>1.96 × 10³⁰ kilograms</strong>. About 330,000 Earths. My working range runs from 1.72 to 2.26 × 10³⁰ kg. The reference value is 1.99.</p>
    <p>There is a catch. I measured a distance in kilometres, and I borrowed an orbit. I want to show you just where the two meet. First, see if you can find the asteroid.</p>
    <RockFinder/>
    <Plate n={1} alt="Perseus finder chart and three successive images of the moving asteroid Pickeringia.">The yellow circle in the photograph marks the field. In the three exposures below it, the circle follows (784) Pickeringia. At magnitude 15 it looks like an unremarkable little star.</Plate>
    <Section no="01 / Two viewpoints" id="viewpoints" title="Most of that motion is useless to me">
      <p>The dot moved 134 arcseconds in four hours and 45 minutes. Most of that is the changing geometry of two objects in orbit, Earth and Pickeringia. What I wanted was a small sideways excursion superimposed on that motion. My telescope was moving too.</p>
      <p>Hold out your thumb. Close one eye, then the other. Your thumb jumps against the far wall. The jump gets smaller as you stretch your arm out. That is parallax. For my two eyes, I can use the very same telescope twice, with several hours of Earth’s rotation in between.</p>
      <Plate n={2} alt="Two lines of sight from different points on a rotating Earth through one asteroid.">Here I have stopped the asteroid for a moment. Watch where the lines of sight end. The farther away the asteroid, the smaller the angle between them.</Plate>
      <p>In 1874 Lord Lindsay and David Gill used the asteroid Juno this way, measuring it against nearby stars in the evening and again in the morning. What I had instead of a few carefully chosen observations was a long, untidy series of exposures taken for a picture of dust.</p>
      <p>On the nights of December 7, 8 and 10 I had an SQA85 with an ASI6200MM mono camera and an SQA55 with an ASI2600MC colour camera. The distance between the scopes plays no part. Each had the full width of the turning Earth to work with, reduced by the actual viewing angle and the hours I observed.</p>
    </Section>
    <Section no="02 / One angle" id="fit" title="The little bend that repeats">
      <p>JPL Horizons supplied a direction as seen from Earth’s centre. I used it to find the right 25 by 25 pixel box in each original exposure. Nearby Gaia stars gave me a map from camera pixels to sky coordinates. I measured the centre of the moving light and discarded close passes by stars, very low views and unreliable measurements.</p>
      <p>I kept 240 luminance exposures from the 85 and 365 colour exposures from the 55. The exposures lasted two, three or five minutes. I used the middle of each one.</p>
      <p>For each sky direction, east and north, I gave the dot a starting point, a speed, a bend and a change in the bend. That makes a cubic curve through all three nights. Separately I calculated the position of my telescope relative to Earth’s centre, projected it across the line of sight, and changed the sign. When I move right, my thumb goes left.</p>
      <p>A cubic can swallow some of that second motion. I took the best cubic out of <em>both</em> the observations and the prediction. How much of the pattern left in one would explain the pattern left in the other?</p>
      <Plate n={3} alt="Cumulative share of positions within each distance of the prediction. On the 85, fitting parallax brings 222 positions within a quarter arcsecond, up from four.">I drew a circle a quarter of an arcsecond in radius around each prediction. On the 85, only four of the 240 dots landed inside. Add the daily swing and 222 land inside. On the 55 the count went from 66 to 203 out of 365.</Plate>
      <Result>On the 85, one extra number cut the scatter from 0.957 to 0.132 arcseconds.</Result>
      <p>That extra number, <em>p</em>, is the angle one equatorial Earth radius would cover at the asteroid if seen sideways. My telescope sees from more than one side of Earth, so the full swing can be larger than p. On December 8 the fitted eastward span was 2.25 pixels on the 85. On the 55, with different sampling and larger pixels, it was 1.85 pixels.</p>
      <RockLab/>
      <Work title="Work through the fit and the units">
        <p>For exposure i let X be the measured pair of sky coordinates in arcseconds, q the signed projection in Earth radii and t the time. The coefficients a through d are separate for the two coordinates. The same scalar p must work for both.</p>
        <Eq tex="\mathbf X_i=\mathbf a+\mathbf b t_i+\mathbf c t_i^2+\mathbf d t_i^3+p\mathbf q_i+\mathbf e_i"/>
        <p>Call the two residual sequences u and v after projecting out the cubic from X and q respectively. Minimise the sum of squared lengths of u − pv. Differentiate with respect to p and set the result to zero.</p>
        <Eq tex="p=\frac{\sum_i\mathbf u_i\cdot\mathbf v_i}{\sum_i\mathbf v_i\cdot\mathbf v_i}"/>
        <p>Each dot product adds the east and north terms. When v is tiny, the denominator collapses. Even a very sharp image can then give a useless distance.</p>
        <p>Here is a way to check my answer on a calculator. Expanding those squared residuals gives a parabola in p. Take the scatter at 2, 3 and 4 arcseconds from the table at the end. <strong>Square each one</strong> and call the results S₂, S₃ and S₄. Three points fix a parabola. Its lowest point is</p>
        <Eq tex="\frac{p}{\mathrm{arcsec}}=3+\frac{S_2-S_4}{2(S_2-2S_3+S_4)}"/>
        <Plate n={4} alt="From the least squares parallax to geometric distance, kilometres per AU and solar mass.">One radian contains 206,264.8 arcseconds. The factor of 1,000 converts the orbital length from kilometres to metres.</Plate>
      </Work>
    </Section>
    <Section no="03 / The controls" id="colour" title="All 173 stars went the wrong way">
      <p>I ran the same experiment on ordinary stars. At their distances the daily parallax is negligible here. All 173 stars that passed the checks on the 85 gave a positive answer. Every one.</p>
      <p>I had given them the colour I assumed for the asteroid, approximately the colour of sunlight. These stars lie in a dusty field and most are redder. Air bends different colours by different amounts. The camera and optics can also shift their images. A colour error changes as the telescope follows the field. So does the signal I want.</p>
      <Plate n={5} alt="The false parallax rises towards redder stars and nearly disappears with individual colour corrections.">Same stars, same exposures. Putting each star’s own Gaia colour back took the median false parallax from 0.222 to 0.003 arcseconds.</Plate>
      <p>There is still an uncomfortable gap on the left of that plot. Even the bluest of the accepted controls was a little redder than my assumed asteroid colour. Moving the assumption in opposite directions took my answer from 2.96 to 3.15 arcseconds. That spread matters more than the precision of many individual positions.</p>
      <Plate n={6} alt="Recovery errors for 48 moving sources planted at four known parallax amplitudes.">I planted six trails per camera at each of four angles, including zero. The root mean square misses were 0.015 and 0.074 arcseconds. The injection and recovery shared a colour model, so an error in that model could escape this test.</Plate>
    </Section>
    <Section no="04 / Falsification" id="challenge" title="The night that gave me 523 arcseconds">
      <p>Before the main measurement I specified which camera counted, the cuts, the uncertainties and when to stop. I required the 85 to clear five times its full allowance and the cameras to agree within three combined allowances. A program multiplied distances by a secret factor. A separate reduction used the same factor, so I could compare the results before seeing either distance.</p>
      <Plate n={7} alt="Thirteen changes to the analysis, including omitting nights and changing the time used for each image.">Removing each night in turn gives 3.01 to 3.09 arcseconds. Substituting the earlier observing position on the last night makes both fits worse. On the 85 the scatter grows from 0.132 to 0.144 arcseconds.</Plate>
      <p>But 163 of the 240 positions came from the first night. When I used only the five-minute exposures I got <strong>523 arcseconds</strong>. The residual scatter was actually smaller. On that short stretch a cubic had already eaten almost the entire parallax pattern. I had flagged that subset as too weak before opening the result. It is a good reason to look at the denominator as well as the scatter.</p>
      <p>Using the start of an exposure gave 3.33 arcseconds. Using the end gave 2.79. Five luminance frames failed my clock checks. After comparing headers and the two camera clocks, before the main fit, I revised my original 30-second allowance. I allowed 15 seconds per night, a 10-second jump within a night and two seconds associated with exposure length. Two clocks can still be wrong together.</p>
      <p>I kept 34 challenges per camera with 30-second errors. Even the smallest result on the 85 was 2.83 arcseconds, above the 0.70 threshold. A threshold is a rule for deciding whether to proceed. It cannot tell me the probability that every assumption is right.</p>
      <Plate n={8} alt="Two reductions of each camera’s data. The original independent SQA85 interval misses the JPL reference line.">After opening the results I added the JPL distance of 432.5 million km. My 430.5 was 2 million short. The other analysis gave 452.3 and missed even at its lower end of 435.6 million km.</Plate>
      <p>On the 55 the two codes agreed within 1%. On the 85 a 5% difference in distance meant a 16% difference in solar mass. The second fit allowed for colour shifts in the air. Another shift appeared to turn with the camera. Allowing a separate shift in each frame, as in my main fit, brought the two answers closer.</p>
      <p>That change came after I knew there was a discrepancy. It also narrowly failed its own colour tests on both cameras. The original disagreement stays in the figure. I gave the later test no weight in my answer.</p>
    </Section>
    <Section no="05 / The scale" id="mass" title="If I know the orbit, do I know the answer?">
      <p>In 1801 Gauss used a short run of positions to predict where Ceres would turn up again. With angles, dates and the laws of motion you can draw a map of the Solar System in units of Earth’s orbit before you know how many kilometres to put on the scale bar.</p>
      <p>I borrowed the map from JPL. I measured the scale bar with Earth’s radius and the daily swing in my images. In practice JPL’s modern solution incorporates solar gravity and measured distances. So this is a reconstruction conditional on that model. The size of the daily swing remained free throughout my fit.</p>
      <p>The 85 gave <strong>3.06 ± 0.14 arcseconds</strong>. The 55 gave 3.08 ± 0.18. The two cameras shared the same air and possibly the same clock errors. I kept the 55 as a check.</p>
      <p>At 06:17 UTC on December 8, JPL put Pickeringia 2.89105 astronomical units from Earth’s centre. One AU is roughly the size of Earth’s orbit measured from the Sun. My angle and Earth’s equatorial radius of 6,378.137 km gave me 430.5 million km at that epoch.</p>
      <Eq tex="\frac{430.5\ \mathrm{million\ km}}{2.89105\ \mathrm{AU}}\simeq 148.9\ \mathrm{million\ km/AU}"/>
      <p>The defined length is 149.6 million km. Now put a body on an orbit of that measured size and ask how much gravitational pull it takes to bring it around once a year.</p>
      <Eq tex="G(M_{\odot}+M_{\oplus})=\frac{4\pi^2 a^3}{P^2}"/>
      <p>I used 365.25 days for P and my one-AU length in metres for a. Earth’s mass is negligible at this precision. Dividing by the laboratory value of G, 6.67430 × 10⁻¹¹ in SI units, gives kilograms. The second camera alone gave 1.91 × 10³⁰ kg.</p>
      <Plate n={9} alt="The inferred mass falls as parallax increases. The adopted range maps to 1.72 to 2.26 times ten to the thirtieth kilograms.">Mass varies as the inverse cube of the angle. A small error in the angle is multiplied roughly threefold, in fractional terms, in the mass.</Plate>
      <Work title="Where the range comes from">
        <p>My main allowances in arcseconds were 0.100 for colour and atmosphere, 0.090 for clocks, 0.030 for the orbital approximation, 0.024 from control measurements and 0.003 for the observing position. I added the squares and took the square root. That assumes the terms act independently.</p>
        <p>I put both endpoints through the inverse cube before rounding. That gives 1.72 to 2.26 × 10³⁰ kg. With the original clock allowance it widens to 1.55 to 2.53. These are sensitivity ranges. Getting within 1.4% of the reference mass was partly luck.</p>
      </Work>
    </Section>
    <Section no="06 / A cancellation" id="density" title="One photograph of the Sun changes the question">
      <p>In July I photographed the Sun in white light. From its angular size I can estimate its mean density even if I throw away the kilometre scale I just measured. The mass varies as distance cubed. So does the volume. Divide one by the other and the scale cancels.</p>
      <Plate n={10} alt="Solar mosaic with a measured radius of 719 pixels, an angular diameter of 1,884 arcseconds and a mean density of 1.42 grams per cubic centimetre.">The circle follows the steepest fall in light at the Sun’s edge. I measured that edge along 720 directions. This is a separate, exploratory calculation.</Plate>
      <p>I still needed the year, G and the Earth–Sun distance that day in units of the orbit, 1.015. I borrowed the scale of 1.3095 arcseconds per pixel from 96 exposures of the Eagle Nebula the following night with the same telescope and camera. Using the Sun’s known diameter to calibrate its own image would have spoiled the experiment.</p>
      <p>The 719-pixel radius gives 1.42 g/cm³. An earlier edge estimate of 714 pixels gives 1.46. The reference is 1.41. Focus, the solar filter and the mosaic can all affect how well that scale transfers. Changing it by 2% moves my answer by about 6%. The agreement cannot validate the asteroid distance.</p>
      <Work title="Why the astronomical unit disappears">
        <p>Let s be the angular radius of the Sun, d its distance in AU and a the length of one AU in metres. Its physical radius is ad sin s. Substitute the mass from the one-year orbit into the formula for density.</p>
        <Eq tex="\rho=\frac{3M_{\odot}}{4\pi (ad\sin s)^3}\simeq\frac{3\pi}{GP^2(d\sin s)^3}"/>
      </Work>
      <p>There was one more reason I wanted that length. The <a href="/blog/the-speed-of-light-in-a-star-cluster/">pulsing stars in M4</a> gave me 7.82 minutes of light travel time per AU. In that experiment I had to look up the kilometres. Now I could take them from this one.</p>
      <Result>148.9 million kilometres divided by 7.82 minutes gives about 317,000 km/s.</Result>
      <p>Still give or take a quarter, almost all from timing the stars. The two halves of that division came from different folders on my drive. One was marked Rho Ophiuchi. The other was marked NGC 1333.</p>
      <p>If you want to try this, blink the original exposures on the stars. Pick a nearby asteroid if you can. At 1 AU the parallax is 8.79 arcseconds, almost three times what I measured. Long runs on both sides of the meridian and an honest clock are worth more here than a beautiful final stack.</p>
    </Section>
    <Sources links={[
      ['https://archive.org/details/dun-echt-volume-two','Lindsay and Gill · Mauritius expedition','Dun Echt Observatory Publications, volume II, including the observations of Juno.'],
      ['https://mathshistory.st-andrews.ac.uk/Biographies/Gauss/','University of St Andrews · Gauss','The 1801 prediction of the position of Ceres.'],
      ['https://astroedu.iau.org/activities/1703/the-4-point-backyard-diurnal-parallax-method/','Eduardo Alvarez · Four-point diurnal parallax','A version you can try over two nights. Vanderbei and Belikov also described a backyard measurement in Sky & Telescope, January 2007.'],
      ['https://ssd.jpl.nasa.gov/horizons/','JPL Horizons · (784) Pickeringia','Geocentric astrometric directions and range, orbit solution JPL #85, planetary ephemeris DE441.'],
      gaia,constants,
      ['https://physics.nist.gov/cgi-bin/cuu/Value?bg','NIST · Newtonian constant of gravitation','The laboratory conversion from a gravitational parameter to mass.'],
      ['https://arxiv.org/abs/1510.07674','IAU Resolution B3 · Nominal conversion constants','The solar radius and mass parameter used for comparisons only.'],
      ['https://arxiv.org/abs/1906.12272','Caerols and Asenjo · Weighing the Sun with five photographs','An alternative experiment using the known diameter of the Sun.']
    ]}><p>The photograph at the top is the finished Perseus field. I measured the individual exposures before stacking. The white-light mosaic was made on July 31, 2026. The two experiments share the same approximation for Earth’s orbit.</p></Sources>
  </>
}
