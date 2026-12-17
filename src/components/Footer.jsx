import { useState } from 'react'
import { Logo } from './Icons'

const columns = {
  Categories: ['Men', 'Women', 'Kids', 'Running', 'Casual', 'New Arrivals'],
  Legal: ['Privacy Policy', 'Terms of Use', 'Refund Policy', 'Cookies'],
  Help: ['Contact Us', 'Track Order', 'Shipping', 'Size Guide', 'FAQs'],
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const subscribe = (e) => {
    e.preventDefault()
    if (!email) return
    setDone(true)
    setEmail('')
  }

  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <a href="#" className="brand light">
            <Logo />
            <span>SoleCraft</span>
          </a>
          <p>
            Premium sneakers for people who walk their own way. Comfort, quality and style in
            every pair since 2026.
          </p>

          <h5>Subscribe to our newsletter</h5>
          <form className="subscribe" onSubmit={subscribe}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button className="btn btn-brown" type="submit">Subscribe</button>
          </form>
          {done && <p className="thanks">Thanks for subscribing! 🎉</p>}
        </div>

        {Object.entries(columns).map(([heading, items]) => (
          <div key={heading} className="footer-col">
            <h5>{heading}</h5>
            {items.map((item) => (
              <a key={item} href="#">{item}</a>
            ))}
          </div>
        ))}
      </div>

      <div className="container footer-bottom">
        <p>© 2026 SoleCraft. All rights reserved.</p>
        <div className="socials">
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">TikTok</a>
          <a href="#">YouTube</a>
        </div>
      </div>
    </footer>
  )
}
