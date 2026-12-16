// Saari images public/images folder se aa rahi hain ("/images/...")
// image  = background removed (public/images/products)
// photo  = original photo (detail popup mein doosri view)
// Price, naam ya sizes change karne hon to yahan karein.

export const CURRENCY = 'Rs.'

export const SIZES = [39, 40, 41, 42, 43, 44, 45]

export const heroSlides = [
  {
    image: '/images/sn4.jpg',
    title: 'Sneakers That Elevate Your Everyday Look',
    text: 'Clean lines, soft cushioning and a fit that keeps up with you from morning coffee to late nights out.',
  },
  {
    image: '/images/sn2.avif',
    title: 'Step Into Comfort, Walk In Style',
    text: 'Handpicked leather and suede pairs made to match the way you really dress.',
  },
  {
    image: '/images/sn3.avif',
    title: 'Bold Soles For Bold Streets',
    text: 'Chunky platforms and minimal uppers. The new season of city sneakers is here.',
  },
]

// pos = photo ka kaun sa hissa card mein dikhe (object-position)
export const banners = [
  {
    image: '/images/sn1.webp',
    pos: '72% 80%',
    title: 'Sneakers That Move With You. Comfortable, Durable & Always In Style.',
    button: 'Find Your Fit',
  },
  {
    image: '/images/sh15.jpg',
    pos: '38% 50%',
    title: 'Fresh Drops. Iconic Silhouettes. Sneakers That Speak Before You Do.',
    button: 'Get Your Pair',
  },
  {
    image: '/images/sn3.avif',
    pos: '50% 60%',
    title: 'STYLE-STACK',
    button: 'Shop Sneakers',
    big: true,
  },
]

const P = '/images/products/'

export const newDrops = [
  {
    id: 1,
    name: 'Olive Court Low',
    tag: "Men's Sneaker",
    price: 6499,
    oldPrice: 7999,
    rating: 4.8,
    reviews: 126,
    image: P + 'sn6.webp',
    photo: '/images/sn6.webp',
    soldOut: [45],
    desc: 'Two-tone olive and white leather upper with a cushioned cupsole for all-day wear.',
  },
  {
    id: 2,
    name: 'Navy Street Classic',
    tag: 'Unisex',
    price: 5999,
    rating: 4.6,
    reviews: 98,
    image: P + 'sn7.webp',
    photo: '/images/sn7.webp',
    soldOut: [39],
    desc: 'Navy panels on a crisp white base. Easy to pair with denim, chinos or cargos.',
  },
  {
    id: 3,
    name: 'Aqua Runner Pro',
    tag: 'Running',
    price: 8999,
    oldPrice: 10499,
    rating: 4.9,
    reviews: 211,
    image: P + 'sh16.webp',
    photo: '/images/sh16.jpg',
    soldOut: [],
    desc: 'Breathable knit mesh with a lightweight foam midsole built for daily miles.',
  },
  {
    id: 4,
    name: 'Triple Stripe White',
    tag: "Men's Sneaker",
    price: 4799,
    rating: 4.5,
    reviews: 74,
    image: P + 'sh17.webp',
    photo: '/images/sh17.jpg',
    soldOut: [44, 45],
    desc: 'Minimal white leather with glossy black stripes and a textured grip sole.',
  },
  {
    id: 5,
    name: 'Sand Suede Slip',
    tag: 'Casual',
    price: 7499,
    rating: 4.7,
    reviews: 53,
    image: P + 'sn5-j.webp',
    photo: '/images/sn5.png',
    soldOut: [],
    desc: 'Soft taupe suede with a tonal sole. Smart enough for the office, relaxed for weekends.',
  },
  {
    id: 6,
    name: 'Night Stride Chunky',
    tag: "Women's Sneaker",
    price: 5499,
    oldPrice: 6299,
    rating: 4.6,
    reviews: 88,
    image: P + 'sh14.webp',
    photo: '/images/sh14.webp',
    soldOut: [43],
    desc: 'Black knit upper, bold white stripes and a chunky sole for extra height.',
  },
]

export const summerCollection = [
  {
    id: 7,
    name: 'Denim Blue Low',
    tag: 'Unisex',
    price: 9499,
    rating: 4.8,
    reviews: 140,
    image: P + 'sh13.webp',
    photo: '/images/sh13.jpg',
    soldOut: [41],
    desc: 'Washed denim-blue overlays with a padded collar and classic low-top shape.',
  },
  {
    id: 8,
    name: 'Pastel Cloud Platform',
    tag: "Women's Sneaker",
    price: 10999,
    rating: 4.9,
    reviews: 67,
    image: P + 'sh20-a.webp',
    photo: '/images/sh20.avif',
    soldOut: [44, 45],
    desc: 'Soft pastel panels on a stacked platform sole. Summer colour in every step.',
  },
  {
    id: 9,
    name: 'Mono Panda Court',
    tag: 'Unisex',
    price: 5299,
    oldPrice: 5999,
    rating: 4.7,
    reviews: 302,
    image: P + 'sn7-a.webp',
    photo: '/images/sn7.avif',
    soldOut: [],
    desc: 'Black and white leather court sneaker. A wardrobe staple that goes with everything.',
  },
  {
    id: 10,
    name: 'Sunburst Trainer',
    tag: 'Kids & Teens',
    price: 3999,
    rating: 4.4,
    reviews: 41,
    image: P + 'sh15-j.webp',
    photo: '/images/sh15.png',
    soldOut: [45],
    desc: 'Bright blue upper with sunny yellow laces and a sturdy rubber outsole.',
  },
  {
    id: 12,
    name: 'Cream Navy Retro',
    tag: "Men's Sneaker",
    price: 8499,
    rating: 4.6,
    reviews: 59,
    image: P + 'sh15.webp',
    photo: '/images/sh15.jpg',
    soldOut: [39, 40],
    desc: 'Cream leather and mesh with navy accents and a thick, cushioned sole.',
  },
]

// Summer grid ka 6th tile (promo card)
export const summerPromo = {
  image: '/images/sn2.avif',
  title: 'Summer Sale',
  text: 'Up to 30% off on selected pairs',
  button: 'Shop the Sale',
}

export const recommended = {
  big: { image: '/images/sn4.jpg', title: 'Sneakers', button: 'View all sneakers' },
  top: { image: '/images/sn2.avif', title: 'Leather', button: 'View collection' },
  bottom: { image: '/images/sn3.avif', title: 'Street', button: 'View collection' },
  wide: { image: '/images/sn1.webp', title: 'Trending Now', button: 'Explore Shop' },
}
