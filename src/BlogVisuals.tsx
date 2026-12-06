import './blog.css'

export const DARK_SKY_ARTWORK = '/stories/dark-skies/dark-skies-photoreal-v3'

export function DarkSkyArtwork({ compact = false }: { compact?: boolean }) {
  return <div className={`dark-sky-artwork ${compact?'compact':''}`}><img src={`${DARK_SKY_ARTWORK}.webp`} width="3072" height="2560" loading={compact?'lazy':'eager'} decoding="async" alt="The city ends. Its light doesn’t. A conceptual mountain landscape shows upward light from a nearby town and a distant city scattering through molecules and aerosols into a telescope. Natural sky brightness, nearby skyglow and distant skyglow add to the observing background. Paths and colors are illustrative, not to scale."/></div>
}

export function BlogSpotlight() {
  return (
    <section className="blog-spotlight" aria-labelledby="blog-spotlight-title">
      <a className="blog-spotlight-art" href="/blog/greedy-for-photons/" tabIndex={-1} aria-hidden="true">
        <img className="ifn-spotlight-image" src="/stories/psrb1259/03_me_at_the_vertex-1000.jpg" width="1000" height="750" loading="lazy" alt="" />
      </a>
      <div>
        <p className="blog-eyebrow">New from the blog / From the archive</p>
        <h2 id="blog-spotlight-title">Greedy<br /><em>for photons.</em></h2>
        <p>Before the cameras, I was a gamma-ray astrophysicist. A pulsar that dives through a star every 3.4 years, the inside of the Parkes dish, and a gamma-ray flare nobody predicted.</p>
        <a className="blog-text-link" href="/blog/greedy-for-photons/">Read the story</a>
        <a className="blog-small-link" href="/blog/">All field notes</a>
      </div>
    </section>
  )
}
