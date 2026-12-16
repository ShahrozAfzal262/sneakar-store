import { useEffect } from 'react'

// Scroll pe smooth animation: jis element pe "reveal" class ho, woh screen mein aate hi
// neeche se fade ho kar upar aata hai. Stagger ke liye style={{ '--d': '120ms' }} dein.
export default function useReveal(enabled = true) {
  useEffect(() => {
    if (!enabled) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      // threshold 0: element ka thoda sa hissa bhi screen pe aaye to dikh jaye
      // (lambi pics screen se badi hain, unka % kabhi poora nahi hota)
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [enabled])
}
