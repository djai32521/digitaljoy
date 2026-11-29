import { BookOpen, Sparkles, ScanLine, Check, ArrowRight, MapPin, Users } from 'lucide-react'

type ProductVisualProps = { id: string; name: string; image?: string }
const secondScreens: Record<string,string> = {
  aiauction: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/47/31/11/473111b2-7bf2-606a-2f6e-f2edf153615e/IMG_1202.png/600x1300bb.webp',
  ssports: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/a1/9b/40/a19b40f0-3cfa-21ab-93bc-9f3e862e3ccc/17c29b50-f783-408e-9f17-937e639ea269_1284_2778-2.jpg/1284x2778bb.jpg',
}

export default function ProductVisual({id,name,image}:ProductVisualProps) {
  return <div className={`product-visual visual-${id}`}>
    <div className="product-ambient ambient-one" aria-hidden="true"/>
    <div className="product-ambient ambient-two" aria-hidden="true"/>
    <div className="product-orbit" aria-hidden="true"/>
    <span className="visual-overline">DIGITAL JOY / {id==='bookgpt'?'INTELLIGENT KNOWLEDGE':id==='dmms'?'DOCUMENT TRANSFORMATION':'MOBILE EXPERIENCE'}</span>
    {id==='bookgpt' ? <>
      <div className="knowledge-photo"><img src="/showcase/bookgpt-library.jpg" alt="도서와 지식의 연결을 표현한 도서관 이미지" loading="lazy"/><div className="knowledge-photo-shade"/><div className="knowledge-photo-title"><BookOpen size={34}/><strong>지식에,<br/>대화를 더하다.</strong><span>BookGPT</span></div></div>
      <div className="knowledge-link"><span><BookOpen size={17}/>도서 · 문서</span><ArrowRight size={18}/><span><Sparkles size={17}/>AI 지식 탐색</span></div>
      <div className="product-floating knowledge-float"><span className="floating-symbol"><Sparkles size={21}/></span><div><strong>필요한 지식을 더 가까이</strong><small>AI 대화 · RAG 기반 탐색</small></div></div>
    </> : id==='dmms' ? <>
      <div className="document-stage"><div className="document-sheet"><span className="document-header"><ScanLine size={20}/>DIGITAL DOCUMENT</span>{image&&<img src={image} alt="DMMS 문서 스캔 이미지" loading="lazy"/>}<div className="document-scanline" aria-hidden="true"/><div className="document-stamp"><Check size={18}/>분류 · 스캔 · 검증</div></div></div>
      <div className="document-flow"><span><i/>문서 분류</span><ArrowRight size={15}/><span><i/>신뢰 스캔</span><ArrowRight size={15}/><span><i/>검증·보관</span></div>
      <div className="product-floating document-float"><span className="floating-symbol"><ScanLine size={22}/></span><div><strong>종이에서 디지털로</strong><small>전자화 업무의 흐름을 연결합니다</small></div></div>
    </> : <>
      <div className="phone-composition"><div className="phone-frame phone-back"><div className="phone-speaker"/>{secondScreens[id]&&<img src={secondScreens[id]} alt={`${name} 추가 서비스 화면`} loading="lazy"/>}</div><div className="phone-frame phone-front"><div className="phone-speaker"/>{image&&<img src={image} alt={`${name} 서비스 화면`} loading="lazy"/>}</div></div>
      <div className="product-floating mobile-product-float"><span className="floating-symbol">{id==='aiauction'?<MapPin size={22}/>:<Users size={22}/>}</span><div><strong>{id==='aiauction'?'경매 정보를 더 명확하게':'함께하는 운동을 더 쉽게'}</strong><small>{id==='aiauction'?'AI 분석 · 위치 기반 탐색':'운동 매칭 · 커뮤니티 · 대회 운영'}</small></div></div>
    </>}
    <span className="visual-footnote">{id==='bookgpt'?'도서와 AI 연결을 표현한 이미지':id==='dmms'?'DMMS · 문서 디지털 전환':'실제 앱 서비스 화면'}</span>
  </div>
}
