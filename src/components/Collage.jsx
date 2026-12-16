import { useEffect, useRef, useState } from 'react'
import tilt from '../tilt'

// Details text ke baad: tirchha (tilted) collage. Har tile isi website ka live, chhota view hai.
// at = kis section tak scroll, dy = us section se kitna neeche (px), h = tile ki unchai (chaurai ke hisaab se)
const PAGE_W = 1440
const CONTENT_X = 100 // container ke bahar ka margin kaat dete hain (1440 - 1240) / 2
const CONTENT_W = 1240

const columns = [
  {
    shift: 0.05,
    tiles: [
      { at: 'recommended', dy: 260, h: 0.75 },
      { at: 'new-drops', dy: 250, h: 0.85 },
    ],
  },
  {
    shift: -0.1,
    tiles: [
      { at: 'new-drops', dy: 880, h: 0.55 },
      { h: 1.08 }, // hero + banners (page ka top)
    ],
  },
  {
    shift: -0.3,
    tiles: [
      { at: 'recommended', dy: 560, h: 0.9 },
      { at: 'summer', dy: 110, h: 0.85 },
    ],
  },
]

const srcFor = (t) => (t.at ? `/?frame=1&at=${t.at}&dy=${t.dy}` : '/?frame=1')

export default function Collage() {
  const ref = useRef(null)
  const [w, setW] = useState(0)

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])

  const colW = w * 0.52 // har column ki chaurai (canvas ke hisaab se)
  const gap = w * 0.05
  const scale = colW / CONTENT_W

  return (
    <section id="gallery" className="collage">
      <div className="collage-canvas reveal" ref={ref} {...tilt(10, 12)}>
        {w > 0 && (
          <div className="collage-plane" style={{ gap }}>
            {columns.map((col, ci) => (
              <div
                key={ci}
                className="collage-col"
                style={{ width: colW, gap, transform: `translateY(${col.shift * colW}px)` }}
              >
                {col.tiles.map((t, ti) => {
                  const tileH = t.h * colW
                  return (
                    <div key={ti} className="mock collage-tile" style={{ height: tileH }}>
                      <iframe
                        src={srcFor(t)}
                        title="SoleCraft preview"
                        loading="lazy"
                        scrolling="no"
                        tabIndex={-1}
                        style={{
                          width: PAGE_W,
                          height: tileH / scale,
                          transform: `translateX(${-CONTENT_X * scale}px) scale(${scale})`,
                        }}
                      />
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
