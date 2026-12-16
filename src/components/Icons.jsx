// Chhote SVG icons – kisi library ki zaroorat nahi
const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const SearchIcon = () => (
  <svg {...base}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
)
export const HeartIcon = ({ filled }) => (
  <svg {...base} fill={filled ? 'currentColor' : 'none'}>
    <path d="M12 21s-7.5-4.6-9.3-9.4C1.5 8.3 3.6 5 7 5c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.4 0 5.5 3.3 4.3 6.6C19.5 16.4 12 21 12 21Z" />
  </svg>
)
export const CartIcon = () => (
  <svg {...base}>
    <path d="M6 7h12l-1 13H7L6 7Z" /><path d="M9 7a3 3 0 0 1 6 0" />
  </svg>
)
export const UserIcon = () => (
  <svg {...base}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
)
export const MenuIcon = () => (
  <svg {...base}><path d="M4 7h16M4 12h16M4 17h10" /></svg>
)
export const CloseIcon = () => (
  <svg {...base}><path d="M6 6l12 12M18 6 6 18" /></svg>
)
export const ArrowLeft = () => (
  <svg {...base} width={16} height={16}><path d="M15 6l-6 6 6 6" /></svg>
)
export const ArrowRight = () => (
  <svg {...base} width={16} height={16}><path d="M9 6l6 6-6 6" /></svg>
)
export const ArrowUpRight = () => (
  <svg {...base} width={16} height={16}><path d="M7 17 17 7M8 7h9v9" /></svg>
)
export const Logo = () => (
  <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="2.5" />
    <path d="M7 19c4 0 7-1.5 10-4.5S22 10 25 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M7 23h18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
)
