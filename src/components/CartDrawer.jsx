import { useEffect } from 'react'
import { CURRENCY } from '../data/products'
import { CloseIcon, CartIcon } from './Icons'

export default function CartDrawer({ open, items, onClose, onQty, onRemove, onCheckout }) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const delivery = subtotal === 0 || subtotal >= 5000 ? 0 : 250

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
          <h3>Your Cart ({items.reduce((n, i) => n + i.qty, 0)})</h3>
          <button onClick={onClose} aria-label="Close cart"><CloseIcon /></button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <CartIcon />
            <p>Your cart is empty</p>
            <button className="btn btn-brown" onClick={onClose}>Continue Shopping</button>
          </div>
        ) : (
          <>
            <ul className="drawer-list">
              {items.map((i) => (
                <li key={i.key} className="drawer-item">
                  <div className="drawer-img"><img src={i.image} alt={i.name} /></div>
                  <div className="drawer-info">
                    <h4>{i.name}</h4>
                    <p>Size: EU {i.size}</p>
                    <div className="qty small">
                      <button onClick={() => onQty(i.key, -1)} aria-label="Decrease">−</button>
                      <span>{i.qty}</span>
                      <button onClick={() => onQty(i.key, 1)} aria-label="Increase">+</button>
                    </div>
                  </div>
                  <div className="drawer-right">
                    <strong>{CURRENCY} {(i.price * i.qty).toLocaleString()}</strong>
                    <button className="remove" onClick={() => onRemove(i.key)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="drawer-foot">
              <div className="row"><span>Subtotal</span><span>{CURRENCY} {subtotal.toLocaleString()}</span></div>
              <div className="row"><span>Delivery</span><span>{delivery ? `${CURRENCY} ${delivery}` : 'Free'}</span></div>
              <div className="row total"><span>Total</span><span>{CURRENCY} {(subtotal + delivery).toLocaleString()}</span></div>
              <button className="btn btn-brown full" onClick={onCheckout}>Checkout</button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
