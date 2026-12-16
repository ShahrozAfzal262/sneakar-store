import { useCallback, useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Showcase from './components/Showcase'
import Details from './components/Details'
import Collage from './components/Collage'
import FullPage from './components/FullPage'
import useReveal from './useReveal'
import BannerGrid from './components/BannerGrid'
import ProductSection from './components/ProductSection'
import Recommended from './components/Recommended'
import CtaBanner from './components/CtaBanner'
import Footer from './components/Footer'
import ProductModal from './components/ProductModal'
import CartDrawer from './components/CartDrawer'
import { newDrops, summerCollection, summerPromo } from './data/products'
import './App.css'

// '?frame=1' = showcase ke andar chhota preview (intro/showcase ke baghair)
const params = new URLSearchParams(window.location.search)
const FRAME = params.has('frame')
const FRAME_AT = params.get('at')
const FRAME_DY = params.has('dy') ? Number(params.get('dy')) : 150
const FRAME_FULL = params.has('full')
if (FRAME) document.documentElement.classList.add('frame')

const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem('cart')) || []
  } catch {
    return []
  }
}

export default function App() {
  const [cart, setCart] = useState(loadCart)
  const [liked, setLiked] = useState([])
  const [toast, setToast] = useState('')
  const [modal, setModal] = useState(null) // { product, intent }
  const [drawer, setDrawer] = useState(false)
  const toastTimer = useRef()

  // Scroll pe smooth animation (sirf main page pe)
  useReveal(!FRAME)

  // Cart refresh ke baad bhi save rahe
  useEffect(() => {
    if (!FRAME) localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  // Preview frame ko kisi section tak scroll karna (right screen)
  useEffect(() => {
    if (!FRAME_AT) return
    const t = setTimeout(() => {
      const el = document.getElementById(FRAME_AT)
      if (el) window.scrollTo({ top: el.offsetTop + FRAME_DY, behavior: 'instant' })
    }, 300)
    return () => clearTimeout(t)
  }, [])

  // Preview frame mein saari images foran load hon (lazy loading frame ke andar kaam nahi karti)
  useEffect(() => {
    if (FRAME) document.querySelectorAll('img[loading="lazy"]').forEach((img) => (img.loading = 'eager'))
  }, [])

  // Full-page preview: apni asli lambai parent page ko bhejna
  useEffect(() => {
    if (!FRAME_FULL) return
    const root = document.getElementById('root')
    const send = () =>
      window.parent.postMessage({ type: 'full-page-height', h: root.scrollHeight }, window.location.origin)
    const ro = new ResizeObserver(send)
    ro.observe(root)
    send()
    return () => ro.disconnect()
  }, [])

  const showToast = (msg) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2400)
  }

  // Pic (frame) ke andar click: popup main page pe khule, cart bhi main page ka
  const openProduct = (product, intent = null) => {
    if (FRAME) window.parent.postMessage({ type: 'open-product', id: product.id, intent }, window.location.origin)
    else setModal({ product, intent })
  }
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

  const toggleLike = (id) => {
    setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))
    if (FRAME) window.parent.postMessage({ type: 'toggle-like', id }, window.location.origin)
  }

  // Main page: pics (frames) se aane wale clicks sunna
  useEffect(() => {
    if (FRAME) return
    const all = [...newDrops, ...summerCollection]
    const onMsg = (e) => {
      if (e.origin !== window.location.origin) return
      const { type, id, intent } = e.data || {}
      if (type === 'open-product') {
        const product = all.find((p) => p.id === id)
        if (product) setModal({ product, intent })
      } else if (type === 'toggle-like') {
        setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))
      }
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [])

  // Pic ke andar links (jaise "Shop Now") pic ko scroll na karein
  useEffect(() => {
    if (!FRAME) return
    const stop = (e) => e.target.closest('a') && e.preventDefault()
    document.addEventListener('click', stop)
    return () => document.removeEventListener('click', stop)
  }, [])

  const shared = { onOpen: openProduct, liked, onLike: toggleLike }

  return (
    <>
      <Navbar
        cartCount={cart.reduce((n, i) => n + i.qty, 0)}
        wishCount={liked.length}
        onCart={() => setDrawer(true)}
      />
      <main>
        <Hero />
        {!FRAME && <Intro />}
        {!FRAME && <Showcase />}
        {!FRAME && <Details />}
        {!FRAME && <Collage />}
        {!FRAME && <FullPage />}

        {/* Shop ke sections sirf preview frames ke andar dikhte hain (pics inhi se banti hain).
            Main page pe yeh dobara nahi aate, taake footer ke baad duplicate na ho. */}
        {FRAME && (
          <>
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
          </>
        )}
      </main>
      {FRAME && <Footer />}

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

      <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
    </>
  )
}
