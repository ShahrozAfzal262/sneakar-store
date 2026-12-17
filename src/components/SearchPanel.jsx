import { useEffect, useRef, useState } from 'react'
import { CURRENCY } from '../data/products'
import { CloseIcon, SearchIcon } from './Icons'

// Navbar ke search icon se khulta hai: naam, type ya detail se sneaker dhoondo
export default function SearchPanel({ open, products, onClose, onPick }) {
  const [q, setQ] = useState('')
  const input = useRef()

  useEffect(() => {
    if (!open) return
    setQ('')
    const t = setTimeout(() => input.current?.focus(), 50)
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const term = q.trim().toLowerCase()
  const results = term
    ? products.filter((p) => `${p.name} ${p.tag} ${p.desc}`.toLowerCase().includes(term))
    : products.slice(0, 6)

  return (
    <>
      <div className={`drawer-backdrop ${open ? 'show' : ''}`} onClick={onClose} />
      <div className={`search-panel ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="search-bar">
          <SearchIcon />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search sneakers, e.g. white, suede, chunky…"
            aria-label="Search sneakers"
          />
          <button onClick={onClose} aria-label="Close search"><CloseIcon /></button>
        </div>

        <p className="search-label">
          {term ? `${results.length} result${results.length === 1 ? '' : 's'} for “${q.trim()}”` : 'Popular right now'}
        </p>

        {results.length === 0 ? (
          <p className="search-none">No sneakers found. Try another word like “white” or “runner”.</p>
        ) : (
          <ul className="search-results">
            {results.map((p) => (
              <li key={p.id}>
                <button onClick={() => onPick(p)}>
                  <span className="drawer-img"><img src={p.image} alt="" /></span>
                  <span className="search-info">
                    <strong>{p.name}</strong>
                    <small>{p.tag}</small>
                  </span>
                  <span className="search-price">{CURRENCY} {p.price.toLocaleString()}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
