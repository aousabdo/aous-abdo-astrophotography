import {Section,Eq,Plate,Result,Work,Sources,constants} from './Parts'
import {LightLab} from './Tools'

export function Clocks(){
  return <>
    <p className="mm-lead">Pick a star on the edge of this photograph. Suppose it gets three times brighter while you eat dinner. Come back ten hours and forty-two minutes later and watch it do it again.</p>
    <p>That star has a name, V12. In June I caught it in a series of five-minute exposures. In September I pointed the telescope back at the same part of the sky. By then V12 had gone through about two hundred more cycles. If I counted forward from June it should have come up bright about twelve minutes before it did.</p>
    <p>I would have blamed the star. Then I looked at its neighbours.</p>
    <Plate n={1} alt="Eighteen pulsating stars marked in the outskirts and centre of M4. V12, V10 and V32 are marked in orange.">M4 sits off to one side of my Rho Ophiuchi field. Look to the right of the crowded core for V12, and well below it for V32. This is the September picture. The measurements come from 108 separate exposures across five nights.</Plate>
    <p>V10 ran eight minutes late. V32 ran ten minutes late. Their periods are quite different. They are stars called RR Lyrae, swelling and contracting, heating and cooling. There is one very good reason for their clocks to slip by the same number of <em>minutes</em>.</p>
    <Result>In the intervening three months I had moved my camera 173 million kilometres farther away from them.</Result>
    <Section no="01 / Geometry" id="orbit" title="One part of the journey gets longer">
      <p>In 1676 Ole Rømer used the eclipses of Jupiter’s moon Io to show that light takes time to travel. When Earth was receding from Jupiter, each successive eclipse had a little more distance to cover. The lateness accumulated.</p>
      <p>I have a much more distant clock. Take a sheet of paper and draw parallel lines across it, each one marking where a pulse of light from M4 has reached. Draw Earth’s orbit over the lines. A move along one of them buys no time at all. Only the distance across them counts.</p>
      <Plate n={2} alt="The projection of Earth's orbit along the incoming light from M4 adds 173 million kilometres to the path in September.">The two horizontal lines are the useful part of the diagram. Their separation is 1.155 astronomical units. I used the calculated position of Earth at each exposure in the fit.</Plate>
      <p>The pulses had already spent thousands of years getting here. I can be quite ignorant of that number. One pulse is a marker, the next is another, and the distance between the markers is set by the star’s period. A difference of nine minutes is about one seventieth of a cycle for V12.</p>
      <Work title="How to read a nine-minute shift from five-minute exposures">
        <p>Near the steepest part of the rise, V12 changes by roughly 1.2 magnitudes in 90 minutes. Shifting a smooth curve by nine minutes there can change the predicted brightness by a tenth of a magnitude or more. Near the maximum the same shift does almost nothing. Points on the slope are worth a great deal.</p>
        <p>Take P in days. At time t in days let g be the projection of Earth’s position towards M4 in AU. A is the trial light travel time in minutes per AU. I add the correction when Earth is closer because I received that pulse early.</p>
        <Eq tex="\phi_i=\left[\frac{t_i+A g_i/1440}{P}+\phi_0\right]\bmod 1"/>
        <p>Taking the fractional part puts every cycle on the same clock face. Each star gets its own phase offset φ₀. A fixed mistake in that star’s absolute phase then disappears. For a period error δP, after N cycles the timing error is about NδP. Over 200 cycles even one second per cycle would mean more than three minutes.</p>
        <Eq tex="\Delta t=A\left(\bar g_{\rm June}-\bar g_{\rm Sept}\right)"/>
        <p>This second equation gives the representative delay I quote. The fit uses the varying projection within each month. I let the amplitudes change because the cameras, atmosphere and filters need not reproduce the survey’s brightness scale.</p>
      </Work>
    </Section>
    <Section no="02 / Fourteen clocks" id="rises" title="Catch them on the way up">
      <p>There are 39 five-minute exposures from one night in June. In September I have four nights, with 54 five-minute and 15 two-minute exposures. Taken together those are only eight and a quarter hours of open shutter. V12 takes longer than that to go around once.</p>
      <p>The Zwicky Transient Facility supplied what I lacked. From its observations between 2018 and 2025 I could work out the periods and the shapes of the light curves. Then I let my own two sets of observations tell me how much one had slipped against the other.</p>
      <Plate n={3} alt="On the fast rising portions of three light curves the September points sit to the right of the June points.">Put a finger halfway up the steep side of the blue curve and move it horizontally to the orange one. The gap is a delay. Each panel uses its own star’s period to bring the cycles together.</Plate>
      <p>I started with eighteen stars. I had screened out known or suspected changes in the pulsations, poor survey fits and severe blends. Four more stars had such uncertain timings that they missed the precision cut. That left 1,479 brightness measurements of fourteen stars.</p>
      <Plate n={4} alt="Fourteen delay estimates, including some negative ones. The three smallest errors carry 81 percent of the weight.">There are stars here that appear to run early. The long bars tell you how little I can say about them individually. Remove the first three rows and it becomes a very different experiment.</Plate>
      <p>For each star I fitted the light curve at many trial values of A. I combined the estimates with more weight for the better clocks. V12, V10 and V32 had 81% of that weight between them.</p>
      <LightLab/>
      <Work title="What the curve measures">
        <p>Take the difference between each measured brightness and the template evaluated at its trial phase, divide by the uncertainty, and square it. Add those penalties, refitting the other parameters at each step. Subtract the smallest total so the bottom of the plot sits at zero.</p>
        <Eq tex="\Delta\chi^2(A)=\chi^2(A)-\min_{a}\chi^2(a)"/>
        <p>The saved profile is a check on my chosen estimate. The latter combines the individual results using inverse variance weights. The extra star-to-star variance fitted for this run was zero.</p>
        <Eq tex="\widehat A=\frac{\sum_j A_j/\sigma_j^2}{\sum_j1/\sigma_j^2}"/>
        <Plate n={5} alt="The fit worsens by about 33 chi-square units at zero light travel time.">Here I extended the trial range past zero. The shaded bar accounts for statistical scatter. A common mistake affecting all fourteen stars could move the entire curve.</Plate>
      </Work>
    </Section>
    <Section no="03 / A spare clock" id="asteroids" title="The easiest way to get the right answer by mistake">
      <p>What if the controller clock was nine minutes off one night in June? Every star would agree. A hundred more stars in the same pictures would only make me more certain of a wrong answer.</p>
      <p>Something else in the frame was moving at a known rate. I measured the position of the asteroid (481) Emita against nearby stars. Divide the error <em>along</em> its predicted track by its angular speed and you have a clock error. An error <em>across</em> the track should make you suspicious of the positions.</p>
      <Plate n={6} alt="Timing offsets from Emita, Brunhild and Phyllis lie near zero, far from a nine-minute error.">Emita appears in both months. Brunhild and Phyllis give additional September checks. The vertical line on the right is the clock error I would need to explain away the result.</Plate>
      <p>At first I missed Emita by about 0.7 arcseconds. Roughly half of that went away when I allowed red and blue stars to have different positions in this low field. I still have 0.36 arcseconds unexplained across the June track. Along it I find about a quarter minute early in June and a quarter minute late in September. I allow about half a minute per AU for clock trouble.</p>
      <p>There was a second way to fool myself. I know how fast light travels. I could try every reasonable combination of stars and filters, notice when the result looked familiar and quietly stop there.</p>
      <p>So the program subtracted a secret number from the answer. I could still see which choices moved it. I wrote down the cuts, the estimator, the error allowances and the condition for giving up before revealing the number.</p>
      <Plate n={7} alt="Variations in colour, measurements, nights, periods and choice of stars leave a positive light travel time.">I split the June exposures into even and odd sets. I used only the green pixels. I tried older periods. The point farthest to the left among the September omissions is a reminder of how few nights there are.</Plate>
      <Work title="The filter problem and three other checks">
        <p>M4 was low in my sky. The June frames were about ten times dimmer than the September frames. I suspect a narrowband filter was in the train. I cannot confirm it. A pulsating star changes colour through its cycle, so a different passband can move the apparent time of its rise.</p>
        <p>I used a mix of 65% g and 35% r template in June and equal shares in September. The measured images combine the red, two green and blue samples. I fitted star profiles in the crowd. Summing light in apertures gave almost the same answer with nearly twice the error.</p>
        <p>ZTF’s heliocentric times already use the speed of light. Rebuilding the periods from uncorrected survey times after opening the result changed 7.82 to 7.84 min/AU. Using the survey itself as an absolute clock gave 8.7 ± 3.0. A star’s period can drift in several years.</p>
        <p>Finally I gave the procedure 180 simulated datasets with answers of 0, 8.32 or 16 min/AU. It read low by 0.24 on average. I kept the uncorrected result as promised. The scatter was about 1.2 to 1.5 min/AU.</p>
      </Work>
    </Section>
    <Section no="04 / The answer" id="speed" title="The number I had to look up">
      <p>I got <strong>7.82 minutes per astronomical unit</strong>. Multiply by 1.155 and you have 9.0 minutes of delay, with about 1.6 minutes of statistical uncertainty and about 2.1 minutes including my other allowances. The expected delay is 9.6 minutes.</p>
      <p>My statistical error in A is 1.4 min/AU. I allowed 1.0 for colour, 0.5 for clocks and 0.5 for period drift. Adding those last three in quadrature gives 1.2. Combining that with 1.4 gives about 1.85 min/AU. These are estimates, especially the allowance for colour.</p>
      <p>To turn minutes per AU into kilometres per second, I had to look up how many kilometres there are in one AU.</p>
      <Eq tex="c=\frac{149\,597\,870.7\ \mathrm{km}}{60\times 7.8174\ \mathrm{s}}\simeq319\,000\ \mathrm{km/s}"/>
      <Plate n={8} alt="An estimated 319,000 kilometres per second spans about 258,000 to 418,000 compared with the defined 299,792.458.">The two ends come from dividing by the long and short travel times. Taking the reciprocal makes the interval lopsided. The reference falls comfortably inside it.</Plate>
      <p>Six per cent high sounds wonderful for something I found in the corner of a photograph. My uncertainty is closer to a quarter. I would be happier with another June night than with another significant digit.</p>
      <p>There is a way to replace that one number I looked up. In December an <a href="/blog/weighing-the-sun/">asteroid passed through my pictures of Perseus</a>. It gave me a scale of 148.9 million kilometres per AU, conditional on its orbit. Try the Pickeringia button above. Now two sets of exposures give me about 317,000 km/s.</p>
      <p>If you have M4 on your drive, look for two very different seasons. Or start before dawn in February and come back in May. Keep the filter fixed, check the clock and take several mornings at each end. This time Earth is moving closer. The sign should reverse.</p>
      <Result>I would love to see the orange curve on the other side of the blue one.</Result>
    </Section>
    <Sources links={[
      ['https://www.optica-opn.org/home/articles/volume_20/issue_7/features/ole_r%C3%B8mer_and_the_speed_of_light/','Optics & Photonics News · Ole Rømer','The eclipses of Io and the historical estimate of 22 minutes across the width of Earth’s orbit.'],
      ['https://arxiv.org/abs/1406.7531','Stetson and colleagues · RR Lyrae in M4','Positions, photometry and independent periods for the stars in this field.'],
      ['https://irsa.ipac.caltech.edu/Missions/ztf.html','Zwicky Transient Facility · IRSA','Public survey light curves used for the periods and shapes. Based on observations obtained with the Samuel Oschin Telescope at Palomar Observatory.'],
      ['https://ssd.jpl.nasa.gov/horizons/','JPL Horizons · Solar System ephemerides','Predicted positions for the asteroid clock check.'],constants
    ]}><p>My images were made with an SQA55 and a colour camera in June and September 2026. The exposure counts include the five observing nights starting June 15 and September 7, 9, 14 and 15. The plots use UTC dates. The finished picture uses the September data.</p></Sources>
  </>
}
