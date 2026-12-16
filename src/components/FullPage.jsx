import { useEffect, useRef, useState } from 'react'
import tilt from '../tilt'

// Collage ke baad: poori website (hero se footer tak) ek lambi pic ki tarah, grey background pe.
// Andar isi website ka live, chhota view hai: "?frame=1&full=1"
const PAGE_W = 1440

export default function FullPage() {
  const ref = useRef(null)
  const [w, setW] = useState(0)
  const [pageH, setPageH] = useState(7600) // frame apni asli lambai khud bhej deta hai

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(ref.current)

    const onMsg = (e) => {
      if (e.origin === window.location.origin && e.data?.type === 'full-page-height') {
        setPageH(e.data.h)
      }
    }
    window.addEventListener('message', onMsg)
    return () => {
      ro.disconnect()
      window.removeEventListener('message', onMsg)
    }
  }, [])

  const scale = w / PAGE_W

  return (
    <section id="website" className="fullpage">
      <div className="fullpage-canvas reveal" {...tilt(2, 6)}>
        <div className="fullpage-frame" ref={ref} style={{ height: w ? pageH * scale : undefined }}>
          {w > 0 && (
            <iframe
              src="/?frame=1&full=1"
              title="SoleCraft full page preview"
              loading="lazy"
              scrolling="no"
              tabIndex={-1}
              style={{ width: PAGE_W, height: pageH, transform: `scale(${scale})` }}
            />
          )}
        </div>
      </div>
    </section>
  )
}
