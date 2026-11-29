import { useState } from 'react'
import { BookOpen, ScanLine, Smartphone, Pause, Play, Sparkles } from 'lucide-react'

/** Decorative SVG animation; CSS also respects prefers-reduced-motion. */
export default function HeroMotion() {
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  return <div className={`hero-visual neural-scene${paused ? ' is-paused' : ''}`}>
    <div className="neural-aura" aria-hidden="true" />
    <div className="neural-grid" aria-hidden="true" />
    <svg className="neural-network" viewBox="0 0 560 520" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="neuralHalo"><stop stopColor="#4ce4d1" stopOpacity=".3"/><stop offset=".55" stopColor="#2b98a3" stopOpacity=".12"/><stop offset="1" stopColor="#2b98a3" stopOpacity="0"/></radialGradient>
        <linearGradient id="neuralLine" x1="80" y1="90" x2="490" y2="440" gradientUnits="userSpaceOnUse"><stop stopColor="#69e9d0"/><stop offset=".5" stopColor="#76c5f5"/><stop offset="1" stopColor="#9f91e5"/></linearGradient>
        <linearGradient id="chipFill" x1="210" y1="185" x2="340" y2="320" gradientUnits="userSpaceOnUse"><stop stopColor="#1a5465"/><stop offset="1" stopColor="#11314d"/></linearGradient>
        <linearGradient id="chipEdge" x1="210" y1="185" x2="340" y2="320" gradientUnits="userSpaceOnUse"><stop stopColor="#95fff0"/><stop offset=".5" stopColor="#43bdcb"/><stop offset="1" stopColor="#b49df7"/></linearGradient>
        <filter id="neuralGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3"/></filter>
      </defs>
      <circle cx="280" cy="260" r="245" fill="url(#neuralHalo)"/>
      <g className="network-shell" stroke="url(#neuralLine)">
        <circle cx="280" cy="260" r="174" strokeOpacity=".3"/>
        <circle cx="280" cy="260" r="209" strokeOpacity=".12" strokeDasharray="2 12"/>
        <ellipse cx="280" cy="260" rx="174" ry="70" strokeOpacity=".33" transform="rotate(-32 280 260)"/>
        <ellipse cx="280" cy="260" rx="174" ry="70" strokeOpacity=".24" transform="rotate(32 280 260)"/>
        <ellipse cx="280" cy="260" rx="82" ry="174" strokeOpacity=".35"/>
        <ellipse cx="280" cy="260" rx="145" ry="174" strokeOpacity=".14"/>
        <path d="M108 237C173 197 375 197 452 237M112 294C180 329 375 329 449 294M147 146C222 171 339 171 414 146M145 373C222 349 339 349 416 373" strokeOpacity=".25"/>
      </g>
      <g className="network-orbit" stroke="url(#neuralLine)"><ellipse cx="280" cy="260" rx="226" ry="123" transform="rotate(-32 280 260)" strokeOpacity=".25"/><ellipse cx="280" cy="260" rx="226" ry="123" transform="rotate(-32 280 260)" strokeWidth="2" strokeDasharray="35 1050" strokeLinecap="round"/><circle cx="87" cy="335" r="5" fill="#84eadb" stroke="none"/><circle cx="470" cy="181" r="4" fill="#b09fef" stroke="none"/></g>
      <g className="network-orbit reverse" stroke="url(#neuralLine)"><ellipse cx="280" cy="260" rx="210" ry="132" transform="rotate(42 280 260)" strokeOpacity=".14"/><ellipse cx="280" cy="260" rx="210" ry="132" transform="rotate(42 280 260)" strokeWidth="2" strokeDasharray="22 1080" strokeLinecap="round"/></g>
      <g stroke="url(#neuralLine)" strokeWidth="1.3"><path className="data-signal" d="M105 145L165 145L224 206"/><path className="data-signal signal-two" d="M454 183H389L336 220"/><path className="data-signal signal-three" d="M421 390H369L329 315"/><path className="data-signal signal-four" d="M94 382L182 382L233 315"/></g>
      <g fill="#84e4e0">{[[171,124],[338,96],[435,202],[406,368],[280,434],[134,353],[110,237],[226,164],[364,184],[184,314],[349,343]].map(([x,y],i)=><circle key={i} className="network-node" style={{animationDelay:`${i*.31}s`}} cx={x} cy={y} r={i%3===0?4:2.5}/>)}</g>
      <circle className="core-pulse" cx="280" cy="260" r="91" stroke="#7cddd0" strokeOpacity=".25"/>
      <circle className="core-pulse pulse-delayed" cx="280" cy="260" r="91" stroke="#7cddd0" strokeOpacity=".25"/>
      <g className="neural-chip"><rect x="208" y="188" width="144" height="144" rx="32" fill="#042336" stroke="#85f7e4" strokeWidth="2" filter="url(#neuralGlow)" opacity=".65"/><rect x="211" y="191" width="138" height="138" rx="29" fill="url(#chipFill)" stroke="url(#chipEdge)" strokeWidth="1.3"/><rect x="221" y="201" width="118" height="118" rx="22" stroke="#a0f6ef" strokeOpacity=".12"/><text x="280" y="275" textAnchor="middle" fill="#e4fffa" fontSize="62" fontFamily="Arial,sans-serif" fontWeight="600" letterSpacing="-4">AI</text><text x="280" y="300" textAnchor="middle" fill="#8dded8" fontSize="8" fontFamily="Arial,sans-serif" letterSpacing="3">CONNECTED</text></g>
    </svg>
    <div className="neural-panel knowledge-panel"><span className="neural-icon"><BookOpen size={22}/></span><div><small>KNOWLEDGE</small><strong>지식과 AI의 만남</strong><span>BookGPT · RAG</span></div><i className="panel-status"/></div>
    <div className="neural-panel document-panel"><span className="neural-icon"><ScanLine size={21}/></span><div><small>DOCUMENT</small><strong>문서의 디지털 전환</strong><span>DMMS · OCR</span></div></div>
    <div className="neural-panel mobile-panel"><span className="neural-icon"><Smartphone size={21}/></span><div><small>EXPERIENCE</small><strong>일상으로 이어지는 기술</strong><span>AI Auction · SSPORTS</span></div></div>
    <div className="neural-tag"><Sparkles size={14}/><span>AI × DIGITAL, CONNECTED.</span></div>
    <button type="button" className="motion-toggle" onClick={()=>setPaused(!paused)} aria-label={paused?'메인 그래픽 움직임 재생':'메인 그래픽 움직임 멈추기'}>{paused?<Play size={12}/>:<Pause size={12}/>}<span>{paused?'움직임 재생':'움직임 멈추기'}</span></button>
  </div>
}
