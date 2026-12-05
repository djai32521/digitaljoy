export default function Logo({ light = false }: { light?: boolean }) {
  return <span className={`logo${light ? ' logo-light' : ''}`}>
    <svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
      <defs><linearGradient id="dj-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0c4da2" /><stop offset="1" stopColor="#072a60" /></linearGradient></defs>
      <path d="M12 0H48L64 16V52A12 12 0 0 1 52 64H12A12 12 0 0 1 0 52V12A12 12 0 0 1 12 0Z" fill="url(#dj-g)" />
      <path className="logo-link" d="M33 18L44 21" stroke="#9db1d4" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="2 3" />
      <circle cx="24" cy="38" r="8.5" fill="none" stroke="#fff" strokeWidth="5" />
      <path d="M33 18V47" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M44 30V47A6.5 6.5 0 0 1 37.5 53.5" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <circle cx="33" cy="18" r="3.4" fill="#fff" />
      <circle className="logo-dot" cx="44" cy="21" r="3.6" fill="#ea5421" />
    </svg>
    <span className="logo-word">DIGITAL JOY<small>AI DEVELOPMENT</small></span>
  </span>
}
