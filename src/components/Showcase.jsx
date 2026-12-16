import { useEffect, useRef, useState } from 'react'
import tilt from '../tilt'

// Text ke baad wala presentation: grey background pe website ki do screens side-by-side.
// Dono screens isi website ka chhota (scaled) live view hain: "?frame=1"
const PAGE_W = 1440 // jis width pe website render ho kar chhoti ki jati hai

export default function Showcase() {
  const ref = useRef(null)
  const [w, setW] = useState(0)

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])

  const H = w * 0.75 // canvas 4:3

  // Left screen: 5% se, upar 8% gap, neeche tak
  const left = { x: 0.05 * w, y: 0.08 * H, width: 0.51 * w, height: 0.92 * H }
  // Right screen: thodi patli, upar se neeche tak (upar se kati hui)
  const right = { x: 0.595 * w, y: 0, width: 0.36 * w, height: H }

  const frame = (box, src, z) => {
    const scale = box.width / PAGE_W
    return (
      <div
        className="mock"
        style={{ left: box.x, top: box.y, width: box.width, height: box.height, '--z': z }}
      >
        <iframe
          src={src}
          title="SoleCraft preview"
          loading="lazy"
          scrolling="no"
          tabIndex={-1}
          style={{ width: PAGE_W, height: box.height / scale, transform: `scale(${scale})` }}
        />
      </div>
    )
  }

  return (
    <section id="showcase" className="showcase">
      <div className="showcase-canvas reveal" ref={ref} style={{ height: H || undefined }} {...tilt(10, 14)}>
        <div className="stage3d">
          {w > 0 && (
            <>
              {frame(left, '/?frame=1', '20px')}
              {frame(right, '/?frame=1&at=new-drops', '80px')}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
