import { useRef } from 'react'
import { CURRENCY } from '../data/products'
import { HeartIcon } from './Icons'

export default function ProductCard({ product, onOpen, liked, onLike }) {
  const stageRef = useRef(null)

  // Mouse ke hisaab se card 3D mein tilt hota hai (re-render ke baghair, sirf CSS variables)
  const handleMove = (e) => {
    const el = stageRef.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${x * 22}deg`)
    el.style.setProperty('--rx', `${-y * 18}deg`)
    el.style.setProperty('--gx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--gy', `${(y + 0.5) * 100}%`)
  }

  const handleLeave = () => {
    const el = stageRef.current
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--rx', '0deg')
  }

  return (
    <article className="product-card">
      <div
        ref={stageRef}
        className="product-stage"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={() => onOpen(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onOpen(product)}
        aria-label={`View ${product.name}`}
      >
        <div className="stage-inner">
          <div className="stage-glow" />
          <img className="shoe" src={product.image} alt={product.name} loading="lazy" draggable="false" />
          <div className="shoe-shadow" />
        </div>

        <button
          className={`like-btn ${liked ? 'liked' : ''}`}
          onClick={(e) => {
            e.stopPropagation()
            onLike(product.id)
          }}
          aria-label="Add to wishlist"
        >
          <HeartIcon filled={liked} />
        </button>
        <span className="quick-view">Quick View</span>
      </div>

      <div className="product-top">
        <span className="price">
          {CURRENCY} {product.price.toLocaleString()}
          {product.oldPrice && <s>{CURRENCY} {product.oldPrice.toLocaleString()}</s>}
        </span>
        <span className="tag">{product.tag}</span>
      </div>
      <h4 className="product-name" onClick={() => onOpen(product)}>{product.name}</h4>
      <p className="product-desc">{product.desc}</p>

      <div className="product-actions">
        <button className="btn btn-soft" onClick={() => onOpen(product, 'cart')}>Add to Cart</button>
        <button className="btn btn-brown" onClick={() => onOpen(product, 'buy')}>Buy Now</button>
      </div>
    </article>
  )
}
