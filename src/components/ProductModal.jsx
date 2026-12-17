import { useEffect, useRef, useState } from 'react'
import { CURRENCY, SIZES } from '../data/products'
import { CloseIcon, HeartIcon } from './Icons'

// 3D viewer: mouse/finger se drag karein to joota ghoomta hai
function Viewer3D({ src, alt }) {
  const [angle, setAngle] = useState(0)
  const [touched, setTouched] = useState(false)
  const drag = useRef(null)

  const down = (e) => {
    drag.current = { x: e.clientX, start: angle }
    setTouched(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e) => {
    if (!drag.current) return
    setAngle(drag.current.start + (e.clientX - drag.current.x) * 0.6)
  }
  const up = () => {
    drag.current = null
  }

  // Jab 90° se zyada ghoome to image ulti (mirror) dikhayein, jaise joote ki doosri side
  const rad = (angle * Math.PI) / 180
  const flipped = Math.cos(rad) < 0

  return (
    <div
      className={`viewer3d ${touched ? '' : 'auto'}`}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
      <div className="viewer-ring" />
      <div className="viewer-rotor" style={touched ? { transform: `rotateY(${angle}deg)` } : undefined}>
        <img
          src={src}
          alt={alt}
          draggable="false"
          style={{ transform: `${flipped ? 'scaleX(-1)' : ''} translateZ(40px) rotate(-8deg)` }}
        />
      </div>
      <div className="viewer-shadow" style={{ '--s': Math.abs(Math.cos(rad)) * 0.4 + 0.6 }} />
      <span className="viewer-hint">⟲ Drag to rotate 360°</span>
    </div>
  )
}

export default function ProductModal({ product, intent, onClose, onAdd, onBuy, liked, onLike }) {
  const [size, setSize] = useState(null)
  const [qty, setQty] = useState(1)
  const [view, setView] = useState('photo') // pehle asli photo, 3D sirf click pe
  const [error, setError] = useState(intent ? 'Please select your size first' : '')

  // Esc se band + body scroll lock
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const submit = (buy) => {
    if (!size) {
      setError('Please select your size first')
      return
    }
    if (buy) onBuy(product, size, qty)
    else onAdd(product, size, qty)
  }

  const stars = '★★★★★'.slice(0, Math.round(product.rating)) + '☆☆☆☆☆'.slice(Math.round(product.rating))

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label="Close"><CloseIcon /></button>

        <div className="modal-media">
          {view === '3d' ? (
            <Viewer3D key={product.id} src={product.image} alt={product.name} />
          ) : (
            <img className="modal-photo" src={product.photo} alt={product.name} />
          )}

          <div className="modal-thumbs">
            <button className={view === 'photo' ? 'active' : ''} onClick={() => setView('photo')}>
              <img src={product.photo} alt="" />
              <span>Photo</span>
            </button>
            <button className={view === '3d' ? 'active' : ''} onClick={() => setView('3d')}>
              <img src={product.image} alt="" />
              <span>3D View</span>
            </button>
          </div>
        </div>

        <div className="modal-info">
          <span className="tag">{product.tag}</span>
          <h2>{product.name}</h2>
          <div className="rating">
            <span className="stars">{stars}</span>
            <span>{product.rating} · {product.reviews} reviews</span>
          </div>

          <div className="modal-price">
            {CURRENCY} {product.price.toLocaleString()}
            {product.oldPrice && <s>{CURRENCY} {product.oldPrice.toLocaleString()}</s>}
          </div>

          <p className="modal-desc">{product.desc}</p>

          <div className="size-head">
            <h5>Select Size (EU)</h5>
            <a href="#" onClick={(e) => e.preventDefault()}>Size Guide</a>
          </div>
          <div className={`size-grid ${error ? 'shake' : ''}`} key={error}>
            {SIZES.map((s) => {
              const out = product.soldOut.includes(s)
              return (
                <button
                  key={s}
                  disabled={out}
                  className={`size ${size === s ? 'selected' : ''}`}
                  onClick={() => {
                    setSize(s)
                    setError('')
                  }}
                >
                  {s}
                </button>
              )
            })}
          </div>
          {error && <p className="size-error">{error}</p>}

          <div className="qty-row">
            <h5>Quantity</h5>
            <div className="qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase">+</button>
            </div>
          </div>

          <div className="modal-actions">
            <button className="btn btn-soft" onClick={() => submit(false)}>Add to Cart</button>
            <button className="btn btn-brown" onClick={() => submit(true)}>Buy Now</button>
            <button
              className={`btn btn-icon ${liked ? 'liked' : ''}`}
              onClick={() => onLike(product.id)}
              aria-label="Wishlist"
            >
              <HeartIcon filled={liked} />
            </button>
          </div>

          <ul className="perks">
            <li>🚚 Free delivery on orders above {CURRENCY} 5,000</li>
            <li>🔁 Easy 7-day size exchange</li>
            <li>💵 Cash on delivery available</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
