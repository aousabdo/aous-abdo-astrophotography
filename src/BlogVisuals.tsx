import './blog.css'

export const DARK_SKY_ARTWORK = '/stories/dark-skies/dark-skies-photoreal-v3'

export function DarkSkyArtwork({ compact = false }: { compact?: boolean }) {
  return <div className={`dark-sky-artwork ${compact?'compact':''}`}><img src={`${DARK_SKY_ARTWORK}.webp`} width="3072" height="2560" loading={compact?'lazy':'eager'} decoding="async" alt="The city ends. Its light doesn’t. A conceptual mountain landscape shows upward light from a nearby town and a distant city scattering through molecules and aerosols into a telescope. Natural sky brightness, nearby skyglow and distant skyglow add to the observing background. Paths and colors are illustrative, not to scale."/></div>
}

export function BlogSpotlight() {
  return (
    <section className="blog-spotlight" aria-labelledby="blog-spotlight-title">
      <a className="blog-spotlight-art" href="/blog/the-sun-in-a-single-line/" tabIndex={-1} aria-hidden="true">
        <img className="ifn-spotlight-image" src="/stories/sun-halpha/sun_halpha_gold-1000.jpg" width="1000" height="1000" loading="lazy" alt="" />
      </a>
      <div>
        <p className="blog-eyebrow">New from the blog / The Sun in hydrogen-alpha</p>
        <h2 id="blog-spotlight-title">The Sun in<br /><em>a single line.</em></h2>
        <p>A 40 mm telescope, one red line of hydrogen and 1/4000 of a second. Sunspots, a filament seven Earths long, live prominences, and a double image hiding in the optics: the film, and the science behind every frame.</p>
        <a className="blog-text-link" href="/blog/the-sun-in-a-single-line/">Watch and read</a>
        <a className="blog-small-link" href="/blog/">All field notes</a>
      </div>
    </section>
  )
}
