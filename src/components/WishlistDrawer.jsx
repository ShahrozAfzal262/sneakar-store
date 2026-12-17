import { useEffect } from 'react'
import { CURRENCY } from '../data/products'
import { CloseIcon, HeartIcon } from './Icons'

// Navbar ke heart icon se khulta hai: pasand kiye hue sneakers
export default function WishlistDrawer({ open, items, onClose, onView, onRemove }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <>
      <div className={`drawer-backdrop ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="drawer-head">
          <h3>Wishlist ({items.length})</h3>
          <button onClick={onClose} aria-label="Close wishlist"><CloseIcon /></button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <HeartIcon />
            <p>No favourites yet. Tap the heart on any sneaker to save it here.</p>
            <button className="btn btn-brown" onClick={onClose}>Browse Sneakers</button>
          </div>
        ) : (
          <ul className="drawer-list">
            {items.map((p) => (
              <li key={p.id} className="drawer-item">
                <div className="drawer-img"><img src={p.image} alt={p.name} /></div>
                <div className="drawer-info">
                  <h4>{p.name}</h4>
                  <p>{p.tag}</p>
                  <button className="btn btn-brown wish-view" onClick={() => onView(p)}>Choose Size</button>
                </div>
                <div className="drawer-right">
                  <strong>{CURRENCY} {p.price.toLocaleString()}</strong>
                  <button className="remove" onClick={() => onRemove(p.id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </>
  )
}
