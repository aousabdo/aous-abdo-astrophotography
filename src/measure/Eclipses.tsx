import {Section,Eq,Plate,Result,Work,Sources,gaia} from './Parts'
import {BinaryLab,MinimaLab} from './Tools'

export function Eclipses(){
  return <>
    <p className="mm-lead">There is enough time between the first and last exposures of this one night on Andromeda for two suns to go all the way around each other.</p>
    <p>Look well below the galaxy, towards the right edge. That orange circle near the corner contains a star with the forgettable name NSVS 3676488. Even at full resolution it looks like a single point. I can separate the two stars inside it by spreading the photograph out in time.</p>
    <Plate n={1} alt="Eight foreground stars marked on a negative of Andromeda. HS And is above the nucleus and NSVS 3676488 is in the lower right.">Two orange circles and six blue ones. All eight mark known binaries in our own Milky Way. The great spiral behind them was the reason I had the telescope out.</Plate>
    <p>I started on the evening of September 15, 2026. The series runs from about 03:17 to 09:59 UTC on the 16th. My SQA55 has a focal length of 264 mm. I took 154 two-minute exposures with a colour camera. That adds up to five hours and eight minutes of light spread over nearly six hours and forty-two minutes.</p>
    <p>The catalogue period of that little star in the corner is 0.251206 days. Multiply by 24 and you get <strong>six hours and two minutes</strong>. I had about forty minutes to spare.</p>
    <Section no="01 / Two kinds of eclipse" id="stars" title="Watch the space between the dips">
      <Plate n={2} alt="HS And drops steeply once. NSVS 3676488 shows three dips separated by two peaks. A lower plot shows typical scatter versus brightness.">The time axes are the same. On the right, count from one deep dip to the next deep dip. Halfway between, the other star is in front. On the left the pair takes almost 45 hours to go around.</Plate>
      <p>The two stars of NSVS 3676488 are in contact. Their shapes and the areas they present to us change through the orbit. The brightness barely has time to flatten out. One peak follows the last dip almost immediately.</p>
      <p>HS And is a different pleasure. For a few hours it hardly does a thing. Then most of the light goes away. A cooler star is crossing the face of the hotter one. Watch what happens to the depths when you switch the vertical scale below.</p>
      <BinaryLab/>
      <Plate n={3} alt="Four illustrative stages of an eclipse above the measured brightness of HS And, with deepest eclipse near 08:00 UTC.">The discs are a sketch. I have not fitted their sizes, colours or orbit. The dots underneath are individual measurements of HS And. The isolated low point at the beginning is a bad measurement.</Plate>
      <Work title="How much of the light actually vanished?">
        <p>Astronomers put brightness on a logarithmic scale. A star that fades by one magnitude leaves about 40% of its original light. For the measured depth of HS And the conversion is</p>
        <Eq tex="\Delta m=-2.5\log_{10}\left(F_{\min}/F_{\rm bright}\right)"/>
        <Eq tex="F_{\min}/F_{\rm bright}=10^{-0.4\times1.255}\simeq 0.315"/>
        <p>So about 69% of the combined light in my aperture was missing. I cannot turn this into the fraction of the larger star’s surface covered without knowing the relative brightness of the two stars, the geometry and the light contributed by any neighbours.</p>
      </Work>
    </Section>
    <Section no="02 / Photometry" id="sky" title="The night had a light curve too">
      <p>Haze, a change of focus or a small shake of the mount can turn a whole field into variable stars. My protection against that was to measure twenty-six stars near HS And at exactly the same time.</p>
      <Plate n={4} alt="Grey tracks for 26 neighbouring stars dip together at some times. The deep orange eclipse persists after removing the shared changes.">The pale vertical streaks in the top panel are frames in trouble. Near the end even the good comparison stars start to fade together. Removing the shared signal leaves the eclipse.</Plate>
      <p>I worked on the calibrated green samples before any stretching or alignment. I solved each exposure against Gaia, found each star again on the original pixels and counted the light inside a circle. A ring outside the circle gave me the local sky to subtract.</p>
      <p>For each comparison star I subtracted its own usual magnitude. I took the median of those changes in each exposure and subtracted it from the target. A comparison star with an unusually large scatter came out of the group. When the group itself became unreliable I rejected the exposure. I lost eight frames out of 154.</p>
      <p>That left 146 measurements of HS And. The typical scatter of its comparison stars was about 0.02 magnitude. NSVS 3676488 is fainter. There I had 143 measurements, forty comparison stars and about 0.045 magnitude of scatter.</p>
      <p>There was a trap halfway through the run. The telescope re-centred, moving stars to a different part of the detector. A small calibration error there can put a step in many curves. Forcing the two pieces of a light curve to have the same average can also flatten a real eclipse. For HS And I could time the minimum using one side of the break.</p>
    </Section>
    <Section no="03 / A clock" id="ephemeris" title="An eclipse that was both early and late">
      <p>The bottom of the dip is broad. Picking the faintest point would give the noisiest exposure an excellent chance of deciding the time. Instead I slid a symmetric curve along the data until it matched both sides together. Seventy-six measurements helped locate the centre.</p>
      <p>I get a heliocentric Julian date of <strong>2461299.84521</strong> on the UTC scale. That is a running count of days with a correction for the changing distance the light travels as Earth orbits the Sun. I estimate 0.53 minute of uncertainty in the fit. The absolute accuracy of my controller clock that night remains unchecked.</p>
      <p>Against the elements in the AAVSO International Variable Star Index, the eclipse was 25.8 minutes early. I went looking for older observations. The Czech VarAstro archive keeps another timetable for the same star. Against that one I was 17.6 minutes late.</p>
      <MinimaLab/>
      <p>My favourite points on this plot are the two you can hardly separate. In November 2020 Reinhold Auer observed an eclipse through two filters. With the VSX numbers those measurements were already 23.6 and 23.2 minutes early. I would have missed that history if I had compared only my number with one prediction.</p>
      <Work title="Reproduce the two predictions">
        <p>An ephemeris is a starting time T₀ and a period P. For an integer cycle count E, the predicted time is T₀ + EP. Observed minus calculated, usually written O − C, is measured here in minutes.</p>
        <Eq tex="(O-C)_{\rm min}=1440\left[T_{\rm obs}-(T_0+EP)\right]"/>
        <p>VSX gives T₀ = 2452500.5045 and P = 1.8571884 days. After 4,738 cycles that is 2461299.86314. VarAstro uses 2446321.644 and 1.857184 days. After 8,065 cycles that is 2461299.83296. I used the primary minima and treated both sets of elements as heliocentric.</p>
        <p>The periods differ by just 0.38 second per orbit. Even if the VSX starting point were exact, a constant difference of 0.33 second per orbit over 4,738 cycles could account for the entire 26-minute discrepancy. The starting points also differ. The history mixes passbands, observers and equipment. I am not fitting a new period to it.</p>
        <p>To time my own eclipse I used a symmetric polynomial in the offset from the trial centre T. I required data on both sides, tried three window widths and resampled the points 300 times.</p>
        <Eq tex="m(t)=a+b(t-T)^2+c(t-T)^4"/>
        <p>The adopted half-width is 1.67 hours. A symmetric curve can still be wrong if the two branches have different shapes. The decimals in the date make the calculation reproducible. They do not guarantee a clock accurate to a second.</p>
      </Work>
    </Section>
    <Section no="04 / The rest of the field" id="six" title="What if I had never heard of HS And?">
      <p>I ranked about 10,700 stars by how strongly they varied, using a smooth correction across the field for speed. In the top fifty, more than half were catalogued variables. Among all the stars the fraction was about 7%. I used catalogue information to tune one cut, so this comparison is only a check on the ranking.</p>
      <Plate n={5} alt="Six more known eclipsing binaries in the same Andromeda exposures, with periods from about six to fifteen hours.">The other six blue circles from the finder. You can examine each of these in the selector above. A few bad points survive even in very convincing curves.</Plate>
      <p>The hardest cases were close neighbours. As the atmosphere changes, a little more light from one spills into the other’s circle. A pair of ordinary stars can imitate a variable. I would want to see the same eclipse on another night before calling any unfamiliar object interesting.</p>
      <p>If you have a few hours on one field, look up an unsaturated EA or EW binary in VSX. Choose a night with a predicted eclipse well inside it. Keep some time on both sides. Measure the neighbours too. And before telling anyone how late it was, find out whose timetable you are using.</p>
      <p>I used <a href="/blog/the-speed-of-light-in-a-star-cluster/">a different kind of stellar clock in M4</a>. There a few minutes made all the difference.</p>
    </Section>
    <Sources links={[
      ['https://cdsarc.cds.unistra.fr/viz-bin/cat/B/vsx','AAVSO · International Variable Star Index','Identifiers, classifications and periods from VSX via VizieR, CDS, Strasbourg. HS And is at 00ʰ 34ᵐ 33.8ˢ, +41° 20′ 05″.'],
      ['https://var.astro.cz/en/Stars/8336','VarAstro · HS And','Primary minima in the last eleven rows through 2020, from observations by M. Lehký, L. Brát, R. Nelson, F. Agerer, R. Diethelm, W. Moschner, S. Kochanek and R. Auer. The second timetable is the one displayed with that record.'],
      gaia,
      ['https://www.astro.louisville.edu/software/astroimagej/','AstroImageJ · A way to try differential photometry','Free software for measuring stars across a series of images. I used my own reduction for the curves here.']
    ]}><p>The header is the finished multi-night picture. The curves use a single unfiltered night at gain 100, with Andromeda high in my sky. For the comparison chart I converted each recorded HJD into a calendar year for the horizontal axis and used the original dates in days for all calculations.</p></Sources>
  </>
}
