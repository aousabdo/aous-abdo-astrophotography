import {Section,Eq,Plate,Result,Work,Sources,gaia} from './Parts'
import {ClusterLab,DustLab} from './Tools'

export function Cluster(){
  return <>
    <p className="mm-lead">What would a photograph of the Sun look like if I could take it a few billion years from now?</p>
    <p>I have something close to a family album. Up near Polaris there is a loose gathering of stars called NGC 188. They were born together long before the Sun. Some have about the same surface temperature as the Sun and give off considerably more light. Farther along in their lives are a handful of orange giants.</p>
    <p>I wanted to see how much of that history would come through a 120 mm refractor, a colour camera and a city sky. I had 51 five-minute exposures. First I had to work out which stars I had photographed.</p>
    <Plate n={1} alt="The same negative of NGC 188 twice. A profusion of stars on the left becomes a smaller family of blue, orange and green circles on the right.">Try picking out the cluster on the left. On the right I have circled likely members, with giants in orange and some unusually blue stars in green. Most of the bright dots are more ambiguous than they look.</Plate>
    <Section no="01 / Membership" id="motion" title="Ask which way they are going">
      <p>For every star in the next picture I have taken away its position. The only things that matter are how fast it appears to drift east and how fast it drifts north. The units are thousandths of an arcsecond per year. I could spend a lifetime taking photographs and still have a hard time seeing the motion on this camera. Gaia has measured it.</p>
      <Plate n={2} alt="A tight group at about minus 2.34 and minus 1.03 milliarcseconds per year stands out among widely scattered field stars.">The group is travelling a little west and a little south on the sky. The inset magnifies the clump. I also checked that each star’s parallax, a measure of its distance, was consistent with the group.</Plate>
      <p>Now I can put the stars back in another order. Each one gets a place according to its colour and brightness in my own photograph. I can make the field stars vanish at the touch of a button. Try it, then put back <em>only</em> the field stars.</p>
      <ClusterLab/>
      <p>The most interesting part of that diagram is where the blue edge of the crowded band makes a turn. Before you read on, see if you can follow it up, around the corner and out to the right.</p>
      <Work title="Why 491 moving stars and 327 measured members?">
        <p>In a radius of 15 arcminutes I found 491 likely members with Gaia G brighter than 16.8 in the motion diagram. My centre was about (−2.336, −1.027) milliarcseconds per year, with median parallax 0.526 milliarcsecond. I allowed a wider spread for faint stars. For parallax the tolerance was three quoted errors or 0.1 milliarcsecond, whichever was larger.</p>
        <p>The control above starts over with the same area and the quality of <em>my</em> measurements. I removed blends, saturated images and failed colours. I kept magnitudes between 11 and 16.8 and colours between −0.13 and 1.72. That leaves 644 objects, of which 327 pass the membership test.</p>
        <p>There are 321 stars in common between the 491 and the 327. Six stars just fainter than the Gaia limit made it into my sample because the magnitude cut here is on my camera’s estimate. This is one place where two nearly equal scales make different selections.</p>
      </Work>
    </Section>
    <Section no="02 / The turnoff" id="age" title="The empty part tells the time">
      <p>Most of a star’s life is spent turning hydrogen into helium in its core. On a plot like this, stars doing that form the main sequence. The more massive ones have more fuel. They also use it at such a furious rate that they finish first.</p>
      <p>Imagine starting with a young cluster and waiting. The bright, hot end begins to empty. As each group of stars exhausts its central hydrogen, its members move off the sequence. Many grow bigger and cooler at the surface, so they move towards the right. The place where the sequence peels away is the main-sequence turnoff.</p>
      <Plate n={3} alt="After the field stars are removed, NGC 188 bends away from the orange young-cluster sequence near magnitude 15. The Sun would be about a magnitude fainter.">The orange guide comes from the Pleiades moved to the apparent scale of NGC 188. Follow it up the left side. The young cluster still has stars in a part of the diagram that is nearly empty in mine.</Plate>
      <p>In my data the two sequences start to separate around magnitude 16. NGC 188 reaches its bluest point near 15. The yellow star marks roughly where the Sun would appear at this distance and through this much dust. It sits about a magnitude below the bend.</p>
      <Plate n={4} alt="Four clusters on an absolute brightness scale. The turnoff shifts from hot stars high in the Pleiades to stars near the Sun in M67 and NGC 188.">The Pleiades, Praesepe and M67 use Gaia photometry. NGC 188 uses mine. Putting them on an absolute scale takes out the simple fact that a nearby cluster looks brighter. The labels give literature ages.</Plate>
      <p>My photograph tells me the cluster is old enough for stars only a little more massive than the Sun to be leaving the main sequence. To give an age in years I would need to compare with models, allowing for the distance, the dust, the composition and unresolved pairs of stars.</p>
      <p>Two recent studies show why I hesitate to put a single number on the image. Yakut and colleagues used six binary systems and obtained <strong>6.41 ± 0.33 billion years</strong>. Dursun and colleagues obtained <strong>7.78 ± 0.23 billion years</strong> from their analysis of the distribution of light with wavelength. Those are different model-based estimates. I have not fitted an age to my stars.</p>
    </Section>
    <Section no="03 / Temperature" id="temperature" title="Is the corner hotter than the Sun?">
      <p>At first sight, just a little. I took the colour of each measured star, made an allowance for dust and used a published relation between colour and surface temperature. The middle of my selection around the bend comes out near 5,850 K. The Sun is at 5,772 K.</p>
      <Plate n={5} alt="Temperatures of 223 bright members, with a separate comparison of camera and spectroscopic temperatures for eleven giants.">Hotter stars are to the left. On the right each line joins two estimates for one giant. Nine of my eleven estimates are hotter than Gaia’s spectroscopic values. A typical difference is about 100 K.</Plate>
      <p>I like that comparison because I had already used Gaia’s <em>colours</em> to calibrate mine. A temperature from a spectrum gives me a different test. I had eleven such checks among the giants and none where I most wanted them, at the turnoff.</p>
      <DustLab/>
      <p>I used E(B−V) = 0.087. Change it by just 0.02 magnitude and the turnoff moves about 80 K. Try 0.034, the central value from the spectral energy distribution analysis by Dursun and colleagues. Holding everything else fixed gives about 5,640 K. Even applying the same calibration to a solar colour gives me about 5,680 K for the Sun.</p>
      <p>So I am comfortable saying these stars have roughly the Sun’s surface temperature. I would be wary of saying which is hotter. The striking thing about the stars at the bend is how much brighter they are.</p>
      <Work title="How much bigger would a star at the bend have to be?">
        <p>One magnitude brighter means about 2.51 times the light in the measured band. For a rough comparison, suppose the conversion to total light is similar because the temperatures are so close. A star of radius R and temperature T has luminosity L proportional to its surface area times T to the fourth power.</p>
        <Eq tex="\frac{R}{R_\odot}=\sqrt{\frac{L}{L_\odot}}\left(\frac{T_\odot}{T}\right)^2"/>
        <p>At equal temperatures that is about 1.6 times the radius of the Sun. It is an illustration of the scale. I have not measured a stellar radius. An unresolved pair can put two stars’ light into one point.</p>
        <p>For the temperature control I use the dwarf and giant coefficients in Table 1 of Mucciarelli and colleagues with [Fe/H] = +0.06. C is the calibrated Gaia-like blue minus red colour. The factor 1.33 is an approximation for this field.</p>
        <Eq tex="C_0=C-1.33\,E(B-V),\qquad Z=[\mathrm{Fe/H}]"/>
        <Eq tex="\frac{5040}{T}=b_0+b_1 C_0+b_2 C_0^2+b_3 Z+b_4 Z^2+b_5 ZC_0"/>
        <p>The turnoff sample is between 14.7 and 15.4 in magnitude with C below 1.0. Giants are brighter than 14.4 with C₀ above 0.8 at my adopted reddening. The blue sample is brighter than 14.7 with C below 0.72. I keep those groups fixed when changing the dust.</p>
      </Work>
    </Section>
    <Section no="04 / Exceptions" id="blue" title="Four stars that look too young">
      <p>Go back to the colour diagram and look above and to the left of the bend. I find four clean, conspicuously blue points in that part of the plot. With the original dust correction they come out between about 6,400 and 7,200 K. There are more candidates in the finder, including some too close to neighbours for clean measurements.</p>
      <p>These are candidates for what astronomers call blue stragglers. A star can gain mass from a companion, or two stars can merge. In this very cluster, ultraviolet observations with Hubble have turned up hot white dwarfs beside blue stragglers. The companion that gave away its outer layers left its core behind. My picture alone cannot tell me which history belongs to any of my four dots.</p>
      <p>I started out wondering what the future Sun would look like. The part of this picture I keep coming back to is an empty strip of sky on a graph. The stars that used to fill it helped me find the ones that will follow them.</p>
    </Section>
    <Sources links={[
      gaia,
      ['https://arxiv.org/abs/2508.09255','Yakut, Kalomeni and Rappaport · Six binaries','An age from modelling several binary systems together.'],
      ['https://arxiv.org/abs/2404.13115','Dursun and colleagues · Light across the spectrum','An independent estimate of the age and reddening of NGC 188.'],
      ['https://arxiv.org/abs/2106.03882','Mucciarelli, Bellazzini and Massari · Stellar temperatures','The colour relations and their calibration ranges.'],
      ['https://arxiv.org/abs/1401.7670','Gosnell and colleagues · Companions of blue stragglers','Three hot white dwarf companions in NGC 188 detected in the far ultraviolet.'],
      ['https://arxiv.org/abs/1510.07674','IAU · Nominal solar values','The Sun’s nominal effective temperature used in the comparison.']
    ]}>
      <p>I measured a linear FLT120 stack through an IDAS light pollution filter, four hours and fifteen minutes in all. My first attempt produced a shapeless cloud. The position solution missed some stars by more than fifteen pixels near one edge. Check the alignment of the measuring circles before worrying about stellar evolution.</p>
      <p>I measured the red, green and blue light above the local sky. I fitted the transformation to Gaia G and BP−RP on roughly half of the calibration stars, including terms for position and colour, then checked the remainder. Typical brightness scatter rises from about 2% near magnitude 13 to 5% near 15. Beyond 16 the colours broaden badly. Gaia supplies positions, the calibration scale and the membership test.</p>
    </Sources>
  </>
}
