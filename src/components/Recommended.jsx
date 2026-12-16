import { recommended } from '../data/products'
import { ArrowUpRight } from './Icons'

function Tile({ item, className, icon }) {
  return (
    <div className={`rec-tile ${className}`}>
      <img src={item.image} alt={item.title} loading="lazy" />
      <div className="rec-label">
        <h3>{item.title}</h3>
        <a href="#summer" className="btn btn-white">
          {item.button} {icon && <ArrowUpRight />}
        </a>
      </div>
    </div>
  )
}

export default function Recommended() {
  return (
    <section id="recommended" className="container section">
      <div className="section-head">
        <h2>Most Recommended Collections For You</h2>
        <p>Picked by our stylists from this month's best sellers: classic shapes, fresh colours, built to last.</p>
      </div>

      <div className="rec-grid">
        <Tile item={recommended.big} className="rec-big" />
        <Tile item={recommended.top} className="rec-top" />
        <Tile item={recommended.bottom} className="rec-bottom" />
        <Tile item={recommended.wide} className="rec-wide" icon />
      </div>
    </section>
  )
}
