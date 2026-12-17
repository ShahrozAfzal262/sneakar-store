import { useEffect, useState } from 'react'
import { heroSlides } from '../data/products'
import { ArrowLeft, ArrowRight } from './Icons'

const DURATION = 6000

export default function Hero() {
  const [index, setIndex] = useState(0)
  const total = heroSlides.length

  const next = () => setIndex((i) => (i + 1) % total)
  const prev = () => setIndex((i) => (i - 1 + total) % total)

  // Har 6 second baad slide khud change hogi
  useEffect(() => {
    const timer = setTimeout(() => setIndex((i) => (i + 1) % total), DURATION)
    return () => clearTimeout(timer)
  }, [index, total])

  return (
    <section id="home" className="hero">
      {heroSlides.map((s, i) => (
        <div key={s.image} className={`hero-bg ${i === index ? 'active' : ''}`}>
          <img src={s.image} alt="" aria-hidden="true" />
        </div>
      ))}
      <div className="hero-tint" />

      <div className="container hero-content">
        <h1 key={index}>
          {heroSlides[index].title.split(' ').map((w, i) => (
            <span key={i} style={{ animationDelay: `${i * 60}ms` }}>{w} </span>
          ))}
        </h1>
        <a href="#new-drops" className="btn btn-hero">Shop Now</a>
      </div>

      <div className="hero-controls">
        <svg className="ring" viewBox="0 0 40 40" key={`r-${index}`}>
          <circle cx="20" cy="20" r="17" className="ring-bg" />
          <circle cx="20" cy="20" r="17" className="ring-fg" style={{ animationDuration: `${DURATION}ms` }} />
          <text x="20" y="24" textAnchor="middle">{index + 1}</text>
        </svg>
        <button className="circle-btn" onClick={prev} aria-label="Previous"><ArrowLeft /></button>
        <button className="circle-btn" onClick={next} aria-label="Next"><ArrowRight /></button>
      </div>
    </section>
  )
}
