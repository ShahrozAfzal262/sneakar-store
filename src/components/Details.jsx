// Showcase (pic) ke baad wala text: Design Direction + Key Highlights (apne alfaaz mein)
const highlights = [
  'A big, bold hero with real lifestyle photos and a headline you cannot miss',
  'Three editorial banners that lead you straight to street styles, fresh drops and everyday pairs',
  'Newly Dropped Collections with clear prices, sizes and one-click add to cart',
  'Recommended and Trending Now picks so there is always something new to discover',
  'A Summer Collection, a seasonal sale and a closing banner with our delivery promise',
]

export default function Details() {
  return (
    <section id="design" className="intro details">
      <div className="reveal">
        <h3>Design Direction</h3>
        <p>
          SoleCraft is built around warm, earthy colours: deep browns, soft creams and a touch
          of olive. It feels calm and premium, like walking into a good streetwear shop. Bright
          white product cards make every shoe stand out against the warmer photo sections, while
          strong serif headings and simple, easy-to-read body text keep the page stylish without
          getting in the way of shopping.
        </p>
      </div>

      <div className="reveal">
        <h3>Key Highlights</h3>
        <ul>
          {highlights.map((h, i) => (
            <li key={h} className="reveal" style={{ '--d': `${i * 90}ms` }}>{h}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
