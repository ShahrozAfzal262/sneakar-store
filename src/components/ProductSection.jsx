import ProductCard from './ProductCard'

export default function ProductSection({ id, title, subtitle, products, onOpen, liked, onLike, promo }) {
  return (
    <section id={id} className="container section">
      <div className="section-head">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      <div className="product-grid">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onOpen={onOpen}
            liked={liked.includes(p.id)}
            onLike={onLike}
          />
        ))}

        {promo && (
          <a href="#new-drops" className="promo-tile">
            <img src={promo.image} alt={promo.title} loading="lazy" />
            <div className="promo-content">
              <h3>{promo.title}</h3>
              <p>{promo.text}</p>
              <span className="btn btn-light">{promo.button}</span>
            </div>
          </a>
        )}
      </div>

      <div className="center">
        <a href="#" className="btn btn-outline">See More Collections</a>
      </div>
    </section>
  )
}
