import { useCallback, useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Intro from './components/Intro'
import useReveal from './useReveal'
import BannerGrid from './components/BannerGrid'
import ProductSection from './components/ProductSection'
import Recommended from './components/Recommended'
import CtaBanner from './components/CtaBanner'
import Footer from './components/Footer'
import ProductModal from './components/ProductModal'
import CartDrawer from './components/CartDrawer'
import SearchPanel from './components/SearchPanel'
import WishlistDrawer from './components/WishlistDrawer'
import { newDrops, summerCollection, summerPromo } from './data/products'
import './App.css'

const allProducts = [...newDrops, ...summerCollection]

const load = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || []
  } catch {
    return []
  }
}

export default function App() {
  const [cart, setCart] = useState(() => load('cart'))
  const [liked, setLiked] = useState(() => load('liked'))
  const [toast, setToast] = useState('')
  const [modal, setModal] = useState(null) // { product, intent }
  const [drawer, setDrawer] = useState(false)
  const [search, setSearch] = useState(false)
  const [wishlist, setWishlist] = useState(false)
  const toastTimer = useRef()

  // Scroll pe smooth animation
  useReveal(true)

  // Cart aur wishlist refresh ke baad bhi save rahein
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])
  useEffect(() => {
    localStorage.setItem('liked', JSON.stringify(liked))
  }, [liked])

  const closeSearch = useCallback(() => setSearch(false), [])
  const closeWishlist = useCallback(() => setWishlist(false), [])

  const showToast = (msg) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2400)
  }

  const openProduct = (product, intent = null) => setModal({ product, intent })
  const closeModal = useCallback(() => setModal(null), [])
  const closeDrawer = useCallback(() => setDrawer(false), [])

  const addItem = (product, size, qty) => {
    const key = `${product.id}-${size}`
    setCart((c) => {
      const found = c.find((i) => i.key === key)
      if (found) return c.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      return [...c, { key, id: product.id, name: product.name, image: product.image, price: product.price, size, qty }]
    })
  }

  const addToCart = (product, size, qty) => {
    addItem(product, size, qty)
    setModal(null)
    showToast(`✓ ${product.name} (EU ${size}) added to cart`)
  }

  const buyNow = (product, size, qty) => {
    addItem(product, size, qty)
    setModal(null)
    setDrawer(true)
  }

  const changeQty = (key, d) =>
    setCart((c) => c.map((i) => (i.key === key ? { ...i, qty: Math.max(1, Math.min(10, i.qty + d)) } : i)))

  const removeItem = (key) => setCart((c) => c.filter((i) => i.key !== key))

  const checkout = () => {
    setCart([])
    setDrawer(false)
    showToast('🎉 Order placed! We will contact you shortly.')
  }

  const toggleLike = (id) => setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))

  const shared = { onOpen: openProduct, liked, onLike: toggleLike }

  return (
    <>
      <Navbar
        cartCount={cart.reduce((n, i) => n + i.qty, 0)}
        wishCount={liked.length}
        onCart={() => setDrawer(true)}
        onSearch={() => setSearch(true)}
        onWishlist={() => setWishlist(true)}
      />
      <main>
        <Hero />
        <Intro />
        <BannerGrid />
        <ProductSection
          id="new-drops"
          title="Newly Dropped Collections"
          subtitle="From street-ready drops to timeless classics: fresh pairs built for style, comfort and everyday wear."
          products={newDrops}
          {...shared}
        />
        <Recommended />
        <ProductSection
          id="summer"
          title="Summer Collections"
          subtitle="Light colours, breathable materials and easy fits for the hottest days of the year."
          products={summerCollection}
          promo={summerPromo}
          {...shared}
        />
        <CtaBanner />
      </main>
      <Footer />

      {modal && (
        <ProductModal
          key={modal.product.id}
          product={modal.product}
          intent={modal.intent}
          onClose={closeModal}
          onAdd={addToCart}
          onBuy={buyNow}
          liked={liked.includes(modal.product.id)}
          onLike={toggleLike}
        />
      )}

      <CartDrawer
        open={drawer}
        items={cart}
        onClose={closeDrawer}
        onQty={changeQty}
        onRemove={removeItem}
        onCheckout={checkout}
      />

      <SearchPanel
        open={search}
        products={allProducts}
        onClose={closeSearch}
        onPick={(p) => {
          setSearch(false)
          openProduct(p)
        }}
      />

      <WishlistDrawer
        open={wishlist}
        items={allProducts.filter((p) => liked.includes(p.id))}
        onClose={closeWishlist}
        onView={(p) => {
          setWishlist(false)
          openProduct(p, 'cart')
        }}
        onRemove={toggleLike}
      />

      <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
    </>
  )
}
