import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, animate } from 'framer-motion'
import {
  ArrowUpRight, ArrowRight, Columns2, Quote, Search, GraduationCap, Users, Upload, ShieldCheck,
  FileText, Layers, Database, BrainCircuit, BookOpenCheck,
} from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const

const shots = [
  { src: '/showcase/bookgpt/01-ai-answer.webp', label: 'PDF + AI 대화', title: '교재를 펼친 채로, 바로 질문합니다.', desc: '왼쪽에는 교재 PDF, 오른쪽에는 AI 대화. 모르는 개념을 물으면 수식과 함께 단계별로 풀어 설명합니다.' },
  { src: '/showcase/bookgpt/02-evidence-page.webp', label: '근거 페이지', title: '모든 답변에 교재 근거를 붙입니다.', desc: '답변에 사용한 본문을 "참고 · 책 19쪽"처럼 표시하고, 누르면 해당 페이지로 이동합니다. 형광펜·필기는 계정별로 저장됩니다.' },
  { src: '/showcase/bookgpt/03-wrong-note.webp', label: '오답 복습', title: '진단부터 오답 복습까지 이어집니다.', desc: '수준 진단 → 오늘의 문제 → 오답노트 흐름으로 학습하고, 해설마다 교재 원문 근거를 확인합니다.' },
]

const stats: [number, string, string][] = [
  [7, '권', '금호출판사 교재 전문 임베딩'],
  [3471934, '자', '누락 없이 검증한 원문'],
  [5798, '개', '로컬 BGE-M3 검색 벡터'],
  [120, '문항', '원문 대조 자격증 연습문항'],
]

const features = [
  { icon: Columns2, title: '나란히 읽기 · AI 대화', desc: 'PDF와 채팅을 나란히 놓고 폭을 드래그로 조절합니다. 나란히 · 이북 · 대화 보기를 바로 전환합니다.' },
  { icon: Quote, title: '근거 페이지 인용', desc: '교재 전체에서 근거를 찾아 답하고, 참고한 페이지와 발췌문을 함께 보여줍니다.' },
  { icon: Search, title: '교재 전문 검색', desc: 'HWP 원고 85개 전체를 구간 단위로 임베딩했습니다. 검색은 외부 전송 없이 서버 안에서 처리됩니다.' },
  { icon: GraduationCap, title: '자격증 학습', desc: '5문항 진단으로 약점을 찾고, 오늘의 10문제와 오답노트로 다시 맞힐 때까지 복습합니다.' },
  { icon: Users, title: '학원 운영', desc: '반을 만들고 과제를 배정하면 수강생은 참여 코드로 들어옵니다. 결과는 CSV로 내려받습니다.' },
  { icon: Upload, title: '출판사 관리', desc: 'PDF · EPUB · HWP · HWPX · TXT · MD 업로드, 공개/비공개 전환, 도서별 AI 허용을 설정합니다.' },
  { icon: ShieldCheck, title: '원고 보호 · 보안', desc: '원본 PDF 대신 페이지를 그려 보여주고 저장·인쇄를 제한합니다. 비밀번호는 PBKDF2-SHA256으로 보호합니다.' },
  { icon: BookOpenCheck, title: '필기 · 책갈피', desc: '형광펜 · 밑줄 · 펜 · 메모 · 책갈피를 원본 변경 없이 계정별로 저장하고, 읽던 페이지를 복원합니다.' },
]

const pipeline = [
  { icon: FileText, t: 'HWP · PDF 원고', d: '출판사 원고 그대로' },
  { icon: Layers, t: '전문 추출 · 검증', d: '처음·중간·끝 누락 검사' },
  { icon: Database, t: 'BGE-M3 벡터 검색', d: '로컬 임베딩' },
  { icon: BrainCircuit, t: 'LLM 답변 + 근거', d: '참고 페이지 인용' },
  { icon: GraduationCap, t: '학습 · 복습', d: '진단 · 문제 · 오답노트' },
]

function Stat({ to, unit }: { to: number; unit: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView || !ref.current) return
    const el = ref.current
    const c = animate(0, to, { duration: 1.8, ease, onUpdate: v => { el.textContent = Math.round(v).toLocaleString('ko-KR') } })
    return () => c.stop()
  }, [inView, to])
  return <strong><span ref={ref}>0</span><small>{unit}</small></strong>
}

export default function BookGptCase({ kmongUrl }: { kmongUrl: string }) {
  const [shot, setShot] = useState(0)
  const [paused, setPaused] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)
  const visible = useInView(boxRef, { margin: '-100px' })

  useEffect(() => {
    if (paused || !visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setTimeout(() => setShot(v => (v + 1) % shots.length), 6000)
    return () => clearTimeout(t)
  }, [shot, paused, visible])

  const s = shots[shot]

  return <article className="bg-case">
    <div className="bg-head">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }}>
        <p className="bg-label"><span>FEATURED CASE</span> BookGPT × 금호출판사</p>
        <h3>출판사의 교재를,<br />질문에 답하는 <em>AI 교재</em>로.</h3>
      </motion.div>
      <motion.p className="bg-lead" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1, ease }}>
        금호출판사 2026 컬렉션 7권을 PDF 이북 서재로 만들고 LLM·RAG를 붙였습니다. 수험생은 교재를 읽다가 바로 질문하고, 답변마다 교재 근거 페이지를 확인하며, 진단과 오답 복습까지 한곳에서 이어갑니다. 출판사는 자기 도서를 직접 올리고 공개 범위와 AI 사용을 관리합니다.
      </motion.p>
    </div>

    <div className="bg-stats">
      {stats.map(([n, u, l]) => <div key={l}><Stat to={n} unit={u} /><span>{l}</span></div>)}
    </div>

    <div className="bg-showcase" ref={boxRef} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="bg-tabs" role="tablist" aria-label="BookGPT 화면 선택">
        {shots.map((x, i) => <button key={x.label} role="tab" aria-selected={shot === i} className={shot === i ? 'on' : ''} onClick={() => setShot(i)}>
          <b>0{i + 1}</b>{x.label}
          {shot === i && !paused && <motion.i key={`p-${shot}`} className="bg-progress" initial={{ scaleX: 0 }} animate={{ scaleX: visible ? 1 : 0 }} transition={{ duration: 6, ease: 'linear' }} />}
        </button>)}
      </div>
      <div className="bg-stage">
        <div className="bg-copy">
          <AnimatePresence mode="wait">
            <motion.div key={shot} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} transition={{ duration: 0.4, ease }}>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="bg-window">
          <div className="bg-window-bar"><i /><i /><i /><span>BookGPT · 건설재료시험기능사 실기</span></div>
          <div className="bg-window-body">
            <AnimatePresence mode="wait">
              <motion.img key={s.src} src={s.src} alt={`BookGPT 실제 화면 — ${s.title}`} loading="lazy"
                initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }} />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>

    <div className="bg-pipeline" aria-label="BookGPT 처리 흐름">
      {pipeline.map((p, i) => <motion.div key={p.t} className="bg-node" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12, ease }}>
        <span className="bg-node-icon"><p.icon size={22} strokeWidth={1.6} /></span>
        <strong>{p.t}</strong><small>{p.d}</small>
        {i < pipeline.length - 1 && <span className="bg-arrow" aria-hidden="true"><i /></span>}
      </motion.div>)}
    </div>

    <div className="bg-features">
      {features.map((f, i) => <motion.div key={f.title} className="bg-feature" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay: (i % 4) * 0.07, ease }}>
        <f.icon size={22} strokeWidth={1.6} />
        <h5>{f.title}</h5>
        <p>{f.desc}</p>
      </motion.div>)}
    </div>

    <div className="bg-foot">
      <div className="chips">{['LLM', 'RAG', 'BGE-M3 임베딩', 'Python', 'Streamlit', 'SQLite', 'PDF 뷰어', 'PWA'].map(t => <span key={t} className="chip">{t}</span>)}</div>
      <div className="bg-actions">
        <a className="btn btn-light" href="#contact">우리 교재로 도입 상담 <ArrowRight size={17} /></a>
        <a className="btn btn-ghost" href={kmongUrl} target="_blank" rel="noopener noreferrer">크몽에서 의뢰하기 <ArrowUpRight size={17} /></a>
      </div>
    </div>
  </article>
}
