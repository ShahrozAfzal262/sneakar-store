// 3D tilt: mouse ke hisaab se element ko --rx / --ry (degree) deta hai.
// CSS mein rotateX(var(--rx)) rotateY(var(--ry)) use karein.
export default function tilt(maxX = 8, maxY = 10) {
  return {
    onMouseMove(e) {
      const el = e.currentTarget
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.setProperty('--ry', `${x * maxY}deg`)
      el.style.setProperty('--rx', `${-y * maxX}deg`)
    },
    onMouseLeave(e) {
      e.currentTarget.style.setProperty('--ry', '0deg')
      e.currentTarget.style.setProperty('--rx', '0deg')
    },
  }
}
