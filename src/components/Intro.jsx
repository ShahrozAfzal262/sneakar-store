// Hero ke baad wala simple text section (apni story, apne alfaaz mein)
export default function Intro() {
  return (
    <section id="about" className="intro">
      <h2 className="reveal">Sneakers For People Who Walk Their Own Way</h2>
      <p className="reveal" style={{ '--d': '120ms' }}>
        We started SoleCraft because we love sneakers and we were tired of shopping for them the
        boring way. A good pair says something about you before you say a word, so the place you
        buy it from should feel just as exciting as opening the box.
      </p>
      <p className="reveal" style={{ '--d': '220ms' }}>
        That is why every pair here is shown the way you would see it in a real store. Turn the shoe
        in 3D, check the real photo, pick your exact size and see what is in stock before you order.
        Fewer surprises, fair prices and an easy exchange if the fit is not perfect.
      </p>
    </section>
  )
}
