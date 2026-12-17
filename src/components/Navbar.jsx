import { useEffect, useState } from 'react'
import { SearchIcon, HeartIcon, CartIcon, UserIcon, MenuIcon, CloseIcon, Logo } from './Icons'

const links = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Collections', id: 'collections' },
  { label: 'New Drops', id: 'new-drops' },
  { label: 'Recommended', id: 'recommended' },
  { label: 'Summer', id: 'summer' },
  { label: 'Contact', id: 'contact' },
]

function goTo(e, id) {
  e.preventDefault()
  const el = document.getElementById(id)
  if (!el) return
  const y = id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY - 80
  window.scrollTo({ top: y, behavior: 'smooth' })
  history.replaceState(null, '', `#${id}`)
}

export default function Navbar({ cartCount, wishCount, onCart, onSearch, onWishlist }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Hero ke upar transparent, scroll karne pe white
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled || open ? 'solid' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" className="brand" onClick={(e) => goTo(e, 'home')}>
          <Logo />
          <span>SoleCraft</span>
        </a>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => { setOpen(false); goTo(e, link.id) }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-icons">
          <button aria-label="Search" onClick={() => { setOpen(false); onSearch() }}><SearchIcon /></button>
          <button aria-label="Account" className="hide-sm"><UserIcon /></button>
          <button aria-label="Wishlist" className="badge-wrap" onClick={() => { setOpen(false); onWishlist() }}>
            <HeartIcon />
            {wishCount > 0 && <span className="badge">{wishCount}</span>}
          </button>
          <button aria-label="Cart" className="badge-wrap" onClick={onCart}>
            <CartIcon />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </button>
          <button className="menu-btn" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  )
}
