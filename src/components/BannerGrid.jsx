import { banners } from '../data/products'
import { Logo } from './Icons'

export default function BannerGrid() {
  return (
    <section id="collections" className="container banner-grid">
      {banners.map((b) => (
        <article key={b.title} className={`banner-card ${b.big ? 'banner-big' : ''}`}>
          <img src={b.image} alt={b.title} loading="lazy" style={{ objectPosition: b.pos }} />
          {!b.big && (
            <span className="banner-logo"><Logo /></span>
          )}
          <div className="banner-overlay">
            <h3>{b.title}</h3>
            <a href="#new-drops" className={b.big ? 'btn btn-light' : 'btn btn-dark'}>
              {b.button}
            </a>
          </div>
        </article>
      ))}
    </section>
  )
}
