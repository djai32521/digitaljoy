import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { motion, useInView, useScroll, useSpring, animate, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight, ArrowRight, Menu, X, Plus, Mail, MapPin, Check, ExternalLink, Download, Phone,
  BrainCircuit, Bot, Rocket, Smartphone, ScanText, Workflow, BookOpen, ScanLine, Sparkles, Trophy, Star,
} from 'lucide-react'
import NeuralField from './components/NeuralField'
import ChatDemo from './components/ChatDemo'
import Logo from './components/Logo'
import BookGptCase from './components/BookGptCase'
import './site.css'

const KMONG_PROFILE = 'https://kmong.com/@%EB%94%94%EC%A7%80%ED%84%B8%EC%A1%B0%EC%9D%B4'
const kmong = (id: string) => `https://kmong.com/gig/${id}`

const nav = [['AI 서비스', '#services'], ['크몽 상품', '#kmong'], ['솔루션', '#solutions'], ['구축사례', '#work'], ['회사소개', '#about']]

const capabilities = [
  { icon: BrainCircuit, title: 'LLM · RAG 지식 서비스', desc: '사내 문서·도서·전문 데이터를 벡터화해 출처 기반으로 답하는 AI 검색·대화 서비스를 구축합니다.', tags: ['RAG', 'Vector DB', 'LLM'], gig: '668348' },
  { icon: Bot, title: 'AI 에이전트 · 업무 자동화', desc: 'GPTs와 에이전트로 반복 업무를 자동화하고, 기존 업무 흐름에 AI를 자연스럽게 연결합니다.', tags: ['GPTs', 'Agent', 'Automation'], gig: '668348' },
  { icon: Rocket, title: 'AI MVP · 바이브 코딩', desc: '아이디어를 빠르게 검증 가능한 AI MVP로 구현하고, 배포 이후 운영과 고도화까지 이어갑니다.', tags: ['MVP', 'Vibe Coding', 'Deploy'], gig: '880440' },
  { icon: Smartphone, title: 'AI 모바일 · 웹 서비스', desc: 'ChatGPT·DeepSeek 등 AI 모델을 연계한 Android·iOS 앱과 웹 서비스를 Flutter·React로 개발합니다.', tags: ['Flutter', 'React', 'AI API'], gig: '548639' },
  { icon: ScanText, title: 'Document AI · OCR', desc: '문서 스캔부터 AI-OCR 인식, 개인정보 마스킹까지 문서 디지털 전환의 전 과정을 처리합니다.', tags: ['AI-OCR', 'Masking', 'DMMS'], gig: '669087' },
  { icon: Workflow, title: 'AI 시스템 연계 · 역공학', desc: 'C#·ASP.NET 등 기존 시스템에 AI 모듈을 연결하고, 소스 복원(REA)부터 운영까지 지원합니다.', tags: ['C# / .NET', 'REA', 'Integration'], gig: '862421' },
]

type Gig = { id: string; title: string; price: string; cat: 'ai' | 'app' | 'doc'; rating?: string; badge?: string }
const gigs: Gig[] = [
  { id: '880440', title: 'AI MVP 개발과 AI 개발 프로그램 운영 및 고도화', price: '1,000,000원~', cat: 'ai', badge: 'NEW' },
  { id: '727640', title: '바이브 코딩 AI MVP 서비스 구현 및 배포', price: '550,000원~', cat: 'ai', rating: '5.0' },
  { id: '862421', title: 'AI 역공학 REA 소스 복원부터 운영까지', price: '550,000원~', cat: 'ai', badge: 'NEW' },
  { id: '727613', title: '바이브 코딩. Google Antigravity로 끝', price: '99,000원~', cat: 'ai', rating: '5.0' },
  { id: '668348', title: 'GPTs 만들어드립니다. 단순작업을 자동화 해보세요', price: '50,000원~', cat: 'doc' },
  { id: '548639', title: 'AI ChatGPT, 딥시크 Web/App 서비스 개발', price: '1,100,000원~', cat: 'app' },
  { id: '536303', title: 'AI ChatGPT 연계 안드로이드, iOS 앱 개발', price: '1,100,000원~', cat: 'app' },
  { id: '538373', title: 'AI ChatGPT 연계 모듈 개발 웹/앱', price: '200,000원~', cat: 'app', rating: '5.0' },
  { id: '669087', title: '문서스캔, AI-OCR, 개인정보마스킹 대행', price: '5,000원~', cat: 'doc' },
  { id: '621847', title: 'AI ChatGPT C#, ASP.NET 개발', price: '견적 문의', cat: 'app' },
]
const gigFilters: [string, string][] = [['all', '전체'], ['ai', 'AI 개발 · MVP'], ['app', 'AI 앱 · 웹 · 연계'], ['doc', '자동화 · 문서']]

const products = [
  { id: 'bookgpt', name: 'BookGPT', label: 'KNOWLEDGE AI', icon: BookOpen, title: '읽는 책에서, 대화하는 지식으로.', desc: 'LLM과 RAG를 결합해 도서를 대화형 지식 데이터로 전환합니다. 책 내용 기반 질의응답, 지식 탐색, 문제 생성과 학습 리포트를 제공합니다.', features: ['RAG 기반 출처 응답', 'AI 대화형 도서 탐색', '지능형 문제 생성', '저작권 고려 활용'], image: '/showcase/bookgpt/01-ai-answer.webp', link: kmong('668348'), linkLabel: '크몽에서 의뢰하기' },
  { id: 'dmms', name: 'DMMS', label: 'DOCUMENT AI', icon: ScanLine, title: '종이 문서를, 신뢰할 수 있는 데이터로.', desc: '모바일 신뢰 스캔과 전자화 공정을 연결하는 문서 처리 시스템입니다. 분류·스캔·품질 검사·검증·서명·보관까지 하나의 흐름으로 구성합니다.', features: ['모바일 신뢰 스캔', 'AI-OCR · 품질 검사', '검증 · 타임스탬프', '보관 · 열람'], image: '/dmms_doc.png', link: kmong('669087'), linkLabel: '크몽에서 의뢰하기' },
  { id: 'aiauction', name: 'AI Auction', label: 'AI REAL ESTATE', icon: Sparkles, title: '복잡한 경매 정보를, 명확한 의사결정으로.', desc: '경매 정보와 AI 분석을 결합한 부동산 경매 플랫폼입니다. 맞춤 매물 추천, 음성 검색, 위치 기반 정보와 권리 분석 리포트를 제공합니다.', features: ['AI 맞춤 매물 추천', '드라이빙 음성 검색', '위치 기반 실시간 정보', '권리 분석 리포트'], image: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/0f/22/ce/0f22cee9-eee9-40af-489e-7b7bb7d27323/IMG_1201.png/600x1300bb.webp', link: 'https://apps.apple.com/us/app/ai-%EC%98%A5%EC%85%98/id6738899811', linkLabel: 'App Store', android: 'https://play.google.com/store/apps/details?id=com.realestatebc.aiauction' },
  { id: 'ssports', name: 'SSPORTS', label: 'SPORTS PLATFORM', icon: Trophy, title: '함께하는 운동이, 더 쉬워집니다.', desc: '생활스포츠 매칭과 커뮤니티를 위한 모바일 플랫폼입니다. 주변 운동 모임 찾기, 일정 관리, 대회 운영을 하나로 연결합니다.', features: ['GPS 기반 인원 매칭', '간편한 일정 관리', '스포츠 커뮤니티', '대회 운영 솔루션'], image: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource116/v4/9a/50/ce/9a50ce83-f0bc-56ee-b301-314c777f2a73/8143bf23-af1c-4843-bfd1-8589149ca4bb_1284_2778.jpg/600x1300bb.jpg', link: 'https://apps.apple.com/us/app/%EC%8D%A8%ED%8F%AC%EC%B8%A0-%EC%83%9D%ED%99%9C-%EC%8A%A4%ED%8F%AC%EC%B8%A0-%EB%A7%A4%EC%B9%AD-%ED%94%8C%EB%9E%AB%ED%8F%BC/id1668067684', linkLabel: 'App Store', android: 'https://play.google.com/store/apps/details?id=com.digitaljoy.supports' },
]

const cases = [
  { tag: '기업 · 브랜드 웹사이트', title: '삼호건축기와', desc: '한식 기와 시공·지붕공사 전문 기업의 브랜드 홈페이지. 시공 절차와 갤러리, 시공일지, FAQ, 견적 문의까지 고객이 상담 전에 궁금한 내용을 한곳에 담았습니다.', url: 'https://samho.shop/', image: '/showcase/samho.webp?v=20261205b' },
  { tag: '출판 · AI 전자책 플랫폼', title: '금호출판사', desc: '국가기술자격 수험서부터 소설·IT 전자책까지. 신간·시리즈·자료실·커뮤니티를 갖춘 출판사 홈페이지로, BookGPT AI 대화와 스마트스토어 구매로 바로 이어집니다.', url: 'https://kumhobook.shop/', image: '/showcase/kumhobook.webp?v=20261205b' },
]

const steps = [
  ['01', '진단 · 요구 정의', '해결할 문제와 데이터 현황을 확인하고 AI 적용 범위를 정의합니다.'],
  ['02', '데이터 · 아키텍처', '모델 선택, RAG 파이프라인, 시스템 구조와 보안 요건을 설계합니다.'],
  ['03', 'AI MVP 프로토타입', '핵심 기능을 빠르게 구현해 실제 데이터로 가능성을 검증합니다.'],
  ['04', '개발 · 품질 평가', '응답 품질과 성능을 평가하며 서비스 수준으로 완성합니다.'],
  ['05', '배포 · 운영 고도화', '배포 후 사용 데이터를 바탕으로 지속적으로 개선합니다.'],
]

const stack = ['OpenAI GPT', 'Claude', 'Gemini', 'DeepSeek', 'LangChain', 'RAG', 'Vector DB', 'GPTs · Agents', 'AI-OCR', 'Python', 'FastAPI', 'React', 'Flutter', 'C# · ASP.NET', 'Docker', 'Nginx']

const history = [['2022.08', '(주)디지털조이 설립'], ['2023.08', '생활스포츠 매칭 플랫폼 써포츠 오픈'], ['2024.04', '제1회 써포츠배 배드민턴 대회 개최'], ['2025.01', '기업부설연구소 및 벤처기업 인증'], ['2025.06', '성수동 사무실 이전']]

const faqs = [
  ['AI 도입을 아직 구체적으로 정하지 못했는데 상담할 수 있나요?', '네. 해결하고 싶은 업무나 문제만 알려주셔도 됩니다. 현재 데이터와 업무 흐름을 듣고 AI 적용이 효과적인 지점과 범위를 함께 정리합니다.'],
  ['크몽에서 의뢰하는 것과 직접 문의하는 것은 어떻게 다른가요?', '크몽은 상품별 패키지와 안전결제로 빠르게 시작할 수 있고, 직접 문의는 범위가 큰 프로젝트나 맞춤 계약에 적합합니다. 어느 쪽이든 같은 개발팀이 진행합니다.'],
  ['사내 문서나 민감한 데이터로 RAG를 구축해도 안전한가요?', '데이터 보관 위치, 접근 권한, 사용 모델의 데이터 정책을 먼저 검토하고 요건에 맞는 구성(사내 서버, 마스킹, 접근 제어 등)을 제안합니다.'],
  ['기존 시스템에 AI 기능만 붙일 수 있나요?', '가능합니다. 기존 시스템의 연동 방식을 검토한 뒤 AI API, 문서 검색, OCR 등 필요한 모듈을 연결합니다. C#·ASP.NET 환경도 지원합니다.'],
]

const ease = [0.22, 1, 0.36, 1] as const

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease }}>{children}</motion.div>
}

function Counter({ to, decimals = 0, suffix = '' }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView || !ref.current) return
    const el = ref.current
    const controls = animate(0, to, { duration: 1.6, ease, onUpdate: v => { el.textContent = v.toFixed(decimals) + suffix } })
    return () => controls.stop()
  }, [inView, to, decimals, suffix])
  return <span ref={ref}>{(0).toFixed(decimals)}{suffix}</span>
}

function SectionHead({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: ReactNode }) {
  return <Reveal className="section-head"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{intro && <p className="section-intro">{intro}</p>}</Reveal>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [gigFilter, setGigFilter] = useState('all')
  const [active, setActive] = useState(0)
  const [formStatus, setFormStatus] = useState('')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const product = products[active]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function requestConsultation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = `[디지털조이 AI 개발 상담] ${data.get('category')} / ${data.get('company') || data.get('name')}`
    const body = `상담 분야: ${data.get('category')}\n회사명: ${data.get('company')}\n성함: ${data.get('name')}\n이메일: ${data.get('email')}\n연락처: ${data.get('phone')}\n\n문의 내용\n${data.get('message')}`
    location.href = `mailto:sdj3252@naver.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setFormStatus('메일 앱에서 내용을 확인한 뒤 전송해 주세요. 메일 앱이 없다면 sdj3252@naver.com으로 직접 보내주세요.')
  }

  const shownGigs = gigs.filter(g => gigFilter === 'all' || g.cat === gigFilter)

  return <>
    <a className="skip-link" href="#main">본문 바로가기</a>
    <motion.div className="scroll-progress" style={{ scaleX: progress }} />
    <header className={`header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-open' : ''}`}>
      <div className="shell nav-wrap">
        <a href="#top" className="brand" aria-label="디지털조이 홈"><Logo light={!scrolled && !menuOpen} /></a>
        <nav className="main-nav" aria-label="주 메뉴">
          {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-kmong" href={KMONG_PROFILE} target="_blank" rel="noopener noreferrer">크몽 <ArrowUpRight size={14} /></a>
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>AI 개발 상담 <ArrowRight size={16} /></a>
        </nav>
        <button className="menu-toggle" aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </header>

    <main id="main">
      {/* HERO */}
      <section className="hero" id="top">
        <NeuralField />
        <div className="hero-glow" aria-hidden="true" />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <motion.p className="hero-badge" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
              <span className="pulse" /> AI DEVELOPMENT COMPANY · 벤처기업 · 기업부설연구소
            </motion.p>
            <h1>
              {['AI로', '비즈니스의 다음을', '설계하고 개발합니다.'].map((line, i) =>
                <span className="line" key={line}><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease }}>{i === 1 ? <>비즈니스의 <em>다음</em>을</> : line}</motion.span></span>)}
            </h1>
            <motion.p className="hero-lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }}>
              LLM · RAG · AI 에이전트부터 AI 앱과 문서 AI까지.<br />디지털조이는 아이디어를 <strong>작동하는 AI 서비스</strong>로 만듭니다.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.75, ease }}>
              <a className="btn btn-primary" href="#contact">프로젝트 상담하기 <ArrowRight size={18} /></a>
              <a className="btn btn-ghost" href="#kmong">크몽 상품 보기 <ArrowUpRight size={18} /></a>
            </motion.div>
          </div>
          <motion.div className="hero-demo" initial={{ opacity: 0, y: 40, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, delay: 0.4, ease }}>
            <ChatDemo />
          </motion.div>
        </div>
        <div className="shell hero-kpis">
          <div><strong><Counter to={2022} /></strong><span>설립 · 서울 성수</span></div>
          <div><strong><Counter to={4} suffix="종" /></strong><span>자체 AI · 플랫폼 솔루션</span></div>
          <div><strong><Counter to={10} suffix="개" /></strong><span>크몽 AI 개발 서비스</span></div>
          <div><strong><Counter to={5} decimals={1} /></strong><span>크몽 고객 평점</span></div>
        </div>
      </section>

      {/* STACK MARQUEE */}
      <div className="marquee" aria-label="기술 스택">
        <div className="marquee-track">{[...stack, ...stack].map((s, i) => <span key={i} aria-hidden={i >= stack.length}>{s}<i /></span>)}</div>
      </div>

      {/* SERVICES */}
      <section className="section" id="services">
        <div className="shell">
          <SectionHead eyebrow="AI CAPABILITIES" title={<>AI 개발의 처음부터 끝까지,<br />한 팀이 책임집니다.</>} intro={<>모델 선택과 데이터 설계부터 서비스 개발, 운영까지.<br />현장의 문제에 맞는 AI를 만듭니다.</>} />
          <div className="cap-grid">
            {capabilities.map((c, i) => <Reveal key={c.title} delay={(i % 3) * 0.08}>
              <a className="cap-card" href={kmong(c.gig)} target="_blank" rel="noopener noreferrer">
                <div className="cap-top"><span className="cap-icon"><c.icon size={26} strokeWidth={1.5} /></span><span className="cap-num">0{i + 1}</span></div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <div className="chips">{c.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>
                <span className="cap-link">크몽에서 보기 <ArrowUpRight size={16} /></span>
              </a>
            </Reveal>)}
          </div>
        </div>
      </section>

      {/* KMONG */}
      <section className="section kmong-section" id="kmong">
        <div className="shell">
          <SectionHead eyebrow="ORDER ON KMONG" title={<>크몽에서 바로,<br />안전하게 의뢰하세요.</>} intro={<>디지털조이의 AI 개발 서비스를 크몽 패키지로 제공합니다.<br />안전결제와 정해진 범위로 빠르게 시작할 수 있습니다.</>} />
          <Reveal className="kmong-bar">
            <div className="kmong-seller">
              <img src="/brand/logo-mark.svg" alt="" width={48} height={48} />
              <div><strong>디지털조이</strong><span><Star size={14} fill="currentColor" /> 5.0 · 크몽 AI 개발 전문 판매자</span></div>
            </div>
            <div className="filters" role="tablist" aria-label="크몽 상품 분류">
              {gigFilters.map(([k, label]) => <button key={k} role="tab" aria-selected={gigFilter === k} className={gigFilter === k ? 'on' : ''} onClick={() => setGigFilter(k)}>{label}</button>)}
            </div>
          </Reveal>
          <motion.div layout className="gig-grid">
            <AnimatePresence mode="popLayout">
              {shownGigs.map(g => <motion.a layout key={g.id} className="gig-card" href={kmong(g.id)} target="_blank" rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.35, ease }}>
                <div className="gig-head">
                  <span className="gig-cat">{gigFilters.find(f => f[0] === g.cat)?.[1]}</span>
                  {g.badge && <span className="chip chip-solid">{g.badge}</span>}
                </div>
                <h3>{g.title}</h3>
                <div className="gig-foot">
                  <span className="gig-price">{g.price}</span>
                  {g.rating && <span className="gig-rating"><Star size={13} fill="currentColor" /> {g.rating}</span>}
                </div>
                <span className="gig-go">크몽에서 의뢰하기 <ArrowUpRight size={16} /></span>
              </motion.a>)}
              {gigFilter === 'all' && <motion.a layout key="more" className="gig-card gig-more" href={KMONG_PROFILE} target="_blank" rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.35, ease }}>
                <Sparkles size={26} strokeWidth={1.5} />
                <h3>원하는 상품이 없나요?</h3>
                <p>크몽 판매자 페이지에서 전체 서비스와 리뷰를 확인하거나, 맞춤 견적을 요청하세요.</p>
                <span className="gig-go">디지털조이 크몽 페이지 <ArrowUpRight size={16} /></span>
              </motion.a>}
            </AnimatePresence>
          </motion.div>
          <div className="kmong-foot">
            <p>표시 가격은 크몽 등록 기준 시작가이며, 옵션과 범위에 따라 달라질 수 있습니다.</p>
            <a className="btn btn-outline" href={KMONG_PROFILE} target="_blank" rel="noopener noreferrer">크몽 전체 서비스 보기 <ExternalLink size={16} /></a>
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="section solutions" id="solutions">
        <div className="shell">
          <SectionHead eyebrow="OUR AI PRODUCTS" title={<>직접 만들고 운영하는<br />디지털조이의 솔루션.</>} intro={<>지식, 문서, 부동산, 스포츠.<br />현장에서 검증한 경험으로 고객의 서비스를 만듭니다.</>} />
          <div className="sol-tabs" role="tablist" aria-label="솔루션 선택">
            {products.map((p, i) => <button key={p.id} role="tab" aria-selected={active === i} className={active === i ? 'on' : ''} onClick={() => setActive(i)}>
              <p.icon size={20} strokeWidth={1.6} /><span>{p.name}</span>
              {active === i && <motion.i layoutId="sol-underline" className="sol-underline" />}
            </button>)}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={product.id} className="sol-panel" role="tabpanel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease }}>
              <div className="sol-copy">
                <p className="eyebrow">{product.label}</p>
                <h3>{product.title}</h3>
                <p>{product.desc}</p>
                <ul>{product.features.map(f => <li key={f}><Check size={16} />{f}</li>)}</ul>
                <div className="sol-actions">
                  <a className="btn btn-primary" href={product.link} target="_blank" rel="noopener noreferrer">{product.linkLabel} <ArrowUpRight size={16} /></a>
                  {product.android && <a className="btn btn-outline" href={product.android} target="_blank" rel="noopener noreferrer">Google Play <ArrowUpRight size={16} /></a>}
                </div>
              </div>
              <div className="sol-visual"><div className="frame-cut"><img src={product.image} alt={`${product.name} 화면`} loading="lazy" /></div></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section process">
        <div className="shell">
          <SectionHead eyebrow="HOW WE BUILD AI" title={<>검증하며 만드는<br />5단계 AI 개발 프로세스.</>} intro={<>빠르게 프로토타입으로 확인하고,<br />데이터로 품질을 끌어올립니다.</>} />
          <div className="process-row">
            <motion.div className="process-line" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease }} />
            {steps.map(([n, t, d], i) => <Reveal key={n} delay={0.15 + i * 0.12} className={`step${i === 2 ? ' step-key' : ''}`}>
              <span className="step-dot">{n}</span><h3>{t}</h3><p>{d}</p>
            </Reveal>)}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className="section work" id="work">
        <div className="shell">
          <SectionHead eyebrow="SELECTED WORK" title={<>아이디어가<br />서비스가 되는 순간.</>} intro={<>AI 교재 플랫폼부터 기업 홈페이지까지.<br />실제로 운영 중인 결과물을 확인해 보세요.</>} />
          <BookGptCase kmongUrl={kmong('668348')} />
          <Reveal className="work-sub"><p className="eyebrow">WEBSITES</p><h3>기업 · 브랜드 웹사이트</h3></Reveal>
          <div className="work-grid">
            {cases.map((c, i) => <Reveal key={c.title} delay={(i % 2) * 0.1}>
              <a className="work-card" href={c.url} target="_blank" rel="noopener noreferrer">
                <div className="work-img frame-cut"><img src={c.image} alt={`${c.title} 화면`} loading="lazy" /></div>
                <div className="work-meta"><span>{c.tag}</span><h3>{c.title}</h3><p>{c.desc}</p><em className="work-url">{c.url.replace('https://', '').replace(/\/$/, '')}</em></div>
                <span className="work-go"><ArrowUpRight size={22} /></span>
              </a>
            </Reveal>)}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about" id="about">
        <div className="shell about-grid">
          <Reveal>
            <p className="eyebrow on-navy">ABOUT DIGITAL JOY</p>
            <h2>기술로 일상의 편리함과<br />비즈니스의 즐거움을 만듭니다.</h2>
            <p className="about-lead">(주)디지털조이는 AI 개발 전문 벤처기업입니다. 기업부설연구소를 기반으로 LLM·RAG, 문서 AI, 모바일 플랫폼을 직접 개발·운영하며 쌓은 경험으로 고객의 AI 전환을 돕습니다.</p>
            <div className="about-badges"><span><Check size={15} /> 벤처기업 인증</span><span><Check size={15} /> 기업부설연구소</span><span><Check size={15} /> 크몽 평점 5.0</span></div>
            <a href="/company-profile.html" target="_blank" rel="noopener noreferrer" className="btn btn-light"><Download size={17} /> 회사소개서 보기</a>
          </Reveal>
          <Reveal delay={0.15} className="timeline">
            {history.map(([y, e]) => <div key={y} className="tl-item"><time>{y}</time><p>{e}</p></div>)}
            <p className="about-addr"><MapPin size={16} /> 서울특별시 성동구 성수이로 118, 성수아카데미타워 724호</p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq">
        <div className="shell faq-grid">
          <Reveal><p className="eyebrow">FAQ</p><h2>자주 묻는 질문</h2><p className="section-intro">더 궁금한 점은 언제든 문의해 주세요.</p>
            <a href="https://blog.naver.com/djai3252" target="_blank" rel="noopener noreferrer" className="text-link">디지털조이 블로그 <ExternalLink size={15} /></a></Reveal>
          <div className="faq-list">
            {faqs.map(([q, a], i) => <Reveal key={q} delay={i * 0.06}><details><summary><span>Q</span>{q}<Plus size={18} /></summary><p>{a}</p></details></Reveal>)}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact" id="contact">
        <div className="shell contact-grid">
          <Reveal className="contact-copy">
            <p className="eyebrow on-navy">LET'S BUILD WITH AI</p>
            <h2>당신의 다음 AI 프로젝트,<br />함께 시작해 볼까요?</h2>
            <p>구체적인 계획이 없어도 괜찮습니다. 해결하고 싶은 문제부터 들려주세요.</p>
            <a className="contact-line" href="tel:01051323252"><Phone size={20} /> 010-5132-3252</a>
            <a className="contact-line" href="mailto:sdj3252@naver.com"><Mail size={20} /> sdj3252@naver.com</a>
            <a className="contact-line" href={KMONG_PROFILE} target="_blank" rel="noopener noreferrer"><Sparkles size={20} /> 크몽에서 의뢰하기 <ArrowUpRight size={16} /></a>
          </Reveal>
          <Reveal delay={0.1}>
            <form className="contact-form" onSubmit={requestConsultation}>
              <h3>AI 개발 상담 요청</h3>
              <label>상담 분야<select name="category" required>
                <option>LLM · RAG 지식 서비스</option><option>AI 에이전트 · 업무 자동화</option><option>AI MVP 개발</option><option>AI 앱 · 웹 서비스</option><option>Document AI · OCR</option><option>시스템 연계 · 기타</option>
              </select></label>
              <div className="form-row"><label>회사명<input name="company" autoComplete="organization" placeholder="회사 또는 기관명" maxLength={100} /></label><label><span>성함 <b>*</b></span><input name="name" autoComplete="name" required placeholder="담당자 성함" maxLength={60} /></label></div>
              <div className="form-row"><label><span>이메일 <b>*</b></span><input name="email" type="email" autoComplete="email" required placeholder="이메일 주소" maxLength={150} /></label><label>연락처<input name="phone" type="tel" autoComplete="tel" placeholder="연락받을 전화번호" maxLength={40} /></label></div>
              <label><span>문의 내용 <b>*</b></span><textarea name="message" required rows={4} placeholder="해결하려는 문제, 필요한 기능, 희망 일정 등을 적어주세요." maxLength={4000} /></label>
              <p className="form-note">입력 내용은 홈페이지에 저장되지 않으며, 메일 앱에서 직접 전송합니다.</p>
              <button type="submit" className="btn btn-primary">이메일로 상담 요청 <ArrowRight size={18} /></button>
              <p role="status" className="form-status">{formStatus}</p>
            </form>
          </Reveal>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="shell">
        <div className="footer-top">
          <Logo light />
          <div className="footer-links">
            <a href={KMONG_PROFILE} target="_blank" rel="noopener noreferrer">크몽</a>
            <a href="https://blog.naver.com/djai3252" target="_blank" rel="noopener noreferrer">Naver Blog</a>
            <a href="https://djai.tistory.com/" target="_blank" rel="noopener noreferrer">Tistory</a>
            <a href="https://www.instagram.com/djai3252/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.facebook.com/profile.php?id=61569426210287" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://www.threads.com/@djai3252" target="_blank" rel="noopener noreferrer">Threads</a>
            <a href="https://x.com/djai3252" target="_blank" rel="noopener noreferrer">X</a>
            <a href="https://www.tiktok.com/@djai3252" target="_blank" rel="noopener noreferrer">TikTok</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>(주)디지털조이 · 서울특별시 성동구 성수이로 118, 성수아카데미타워 724호<br />Tel. 010-5132-3252 · Fax. 0504-378-3252 · sdj3252@naver.com</p>
          <p className="copyright">© {new Date().getFullYear()} DIGITAL JOY Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
    <a href="#contact" className="fab" aria-label="AI 개발 상담"><Mail size={20} /><span>상담하기</span></a>
  </>
}

export default App
