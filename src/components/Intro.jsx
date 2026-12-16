// Hero ke baad wala simple text section (apni story, apne alfaaz mein)
const points = [
  {
    label: 'The Problem',
    text:
      'Buying sneakers online often feels like scrolling through a spreadsheet. Same white boxes, same tiny photos, no feel for how a pair actually looks on your feet. You end up guessing the size, hoping the colour is right and waiting weeks to find out.',
  },
  {
    label: 'Our Solution',
    text:
      'SoleCraft shows every pair the way you would see it in a real store. Turn the shoe in 3D, check the real photo, pick your exact size and see what is in stock before you order. Fewer surprises, faster delivery and an easy exchange if the fit is not perfect.',
  },
  {
    label: 'Our Promise',
    text:
      'Every pair is checked by hand before it leaves our warehouse. We keep prices fair, offer cash on delivery across Pakistan, and if something is not right, our team sorts it out within seven days.',
  },
]

export default function Intro() {
  return (
    <section id="about" className="intro">
      <h2 className="reveal">Sneakers For People Who Walk Their Own Way</h2>
      <p className="reveal" style={{ '--d': '120ms' }}>
        We started SoleCraft because we love sneakers and we were tired of shopping for them the
        boring way. A good pair says something about you before you say a word, so the place you
        buy it from should feel just as exciting as opening the box.
      </p>

      {points.map((p) => (
        <div key={p.label} className="reveal">
          <h3>{p.label}</h3>
          <p>{p.text}</p>
        </div>
      ))}
    </section>
  )
}
