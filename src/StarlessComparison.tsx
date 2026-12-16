import { useState, type CSSProperties } from 'react'
import './starless-comparison.css'

export const starlessComparisons = [
  {
    slug: 'sh2-131-flt120',
    title: 'The Elephant Trunk',
    catalog: 'IC 1396',
    width: 2400,
    height: 1614,
    variant: 'elephant-trunk-flt120',
  },
  {
    slug: 'dark-shark-nebula-flt120',
    title: 'The Dark Shark Nebula',
    catalog: 'LDN 1235',
    width: 2400,
    height: 1605,
    variant: 'dark-shark-flt120',
  },
] as const

type Comparison = typeof starlessComparisons[number]

export function StarlessComparison({ frame, detail = false }: { frame: Comparison; detail?: boolean }) {
  const [starless, setStarless] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const alternate = `/astro/starless/${frame.variant}`
  const sizes = detail ? '100vw' : '(max-width: 720px) 100vw, 48vw'
  const image = (
    <>
      <img
        src={`/astro/${frame.slug}.jpg`}
        srcSet={`/astro/responsive/${frame.slug}-800.webp 800w, /astro/responsive/${frame.slug}-1400.webp 1400w, /astro/${frame.slug}.jpg ${frame.width}w`}
        sizes={sizes}
        width={frame.width}
        height={frame.height}
        alt={frame.title}
        loading={detail ? 'eager' : 'lazy'}
        decoding="async"
      />
      <img
        className="starless-layer"
        src={`${alternate}.webp`}
        srcSet={`${alternate}-900.webp 900w, ${alternate}.webp ${frame.width}w`}
        sizes={sizes}
        width={frame.width}
        height={frame.height}
        alt=""
        aria-hidden="true"
        loading={detail ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => { setReady(true); setFailed(false) }}
        onError={() => { setReady(false); setFailed(true); setStarless(false) }}
      />
    </>
  )

  return (
    <figure
      className={`starless-comparison${detail ? ' starless-detail' : ''}`}
      data-ready={ready}
      data-starless={starless}
      style={{ '--frame-ratio': frame.width / frame.height } as CSSProperties}
    >
      {detail
        ? <div className="starless-image">{image}</div>
        : <a className="starless-image" href={`/photographs/${frame.slug}/`} aria-label={`Open ${frame.title}, FLT 120 photograph`}>{image}</a>}
      <figcaption className="starless-caption">
        {detail ? <span className="starless-hint">Compare both renderings</span> : (
          <div>
            <h3>{frame.title}</h3>
            <p>{frame.catalog} · William Optics FLT 120</p>
          </div>
        )}
        {failed ? <span role="status">Starless view unavailable</span> : (
          <button
            type="button"
            aria-pressed={starless}
            aria-label={`Starless view of ${frame.title}`}
            disabled={!ready}
            onClick={() => setStarless(value => !value)}
          >
            <span aria-hidden="true" className="starless-indicator" />
            Starless
          </button>
        )}
      </figcaption>
    </figure>
  )
}
