import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BrainCircuit, FileText, Database, Send } from 'lucide-react'

const scenarios = [
  {
    model: 'RAG · 사내 규정 문서',
    q: '연차를 반차로 나눠 쓸 수 있나요?',
    sources: ['취업규칙 제23조', '휴가운영지침 v3'],
    a: '네, 가능합니다. 휴가운영지침 3.2항에 따라 연차는 0.5일 단위로 분할 사용할 수 있으며, 전날까지 전자결재로 신청하면 됩니다.',
  },
  {
    model: 'Document AI · OCR',
    q: '스캔한 계약서에서 개인정보를 가려줘.',
    sources: ['계약서_2026.pdf', '마스킹 규칙 6종'],
    a: '12페이지에서 주민등록번호 2건, 연락처 3건, 계좌번호 1건을 인식해 마스킹했습니다. 원본은 암호화하여 별도 보관합니다.',
  },
  {
    model: 'BookGPT · 도서 지식',
    q: '이 책의 3장 핵심을 퀴즈로 만들어줘.',
    sources: ['3장 본문 18p', '학습 목표'],
    a: '3장의 핵심 개념 4가지를 바탕으로 객관식 5문항과 해설을 생성했습니다. 난이도는 중급으로 맞췄습니다.',
  },
]

/** Looping, typed demo of an AI assistant answering with retrieved sources. */
export default function ChatDemo() {
  const [idx, setIdx] = useState(0)
  const [phase, setPhase] = useState<'ask' | 'search' | 'answer'>('ask')
  const [typedQ, setTypedQ] = useState('')
  const [typedA, setTypedA] = useState('')
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const s = scenarios[idx]

  useEffect(() => {
    if (reduced) return
    let cancelled = false
    const timers: number[] = []
    const wait = (ms: number) => new Promise<void>(r => { timers.push(window.setTimeout(r, ms)) })
    ;(async () => {
      setPhase('ask'); setTypedQ(''); setTypedA('')
      for (let i = 1; i <= s.q.length; i++) { if (cancelled) return; setTypedQ(s.q.slice(0, i)); await wait(55) }
      await wait(350); if (cancelled) return
      setPhase('search'); await wait(1300); if (cancelled) return
      setPhase('answer')
      for (let i = 1; i <= s.a.length; i++) { if (cancelled) return; setTypedA(s.a.slice(0, i)); await wait(22) }
      await wait(3200); if (!cancelled) setIdx(v => (v + 1) % scenarios.length)
    })()
    return () => { cancelled = true; timers.forEach(clearTimeout) }
  }, [idx, s.q, s.a, reduced])

  const q = reduced ? s.q : typedQ
  const a = reduced ? s.a : typedA
  const shown = reduced ? 'answer' : phase
  return <div className="chat-demo" role="img" aria-label="디지털조이 AI 어시스턴트 시연 화면">
    <div className="chat-bar">
      <span className="dots"><i /><i /><i /></span>
      <span className="chat-title"><BrainCircuit size={15} /> DJ AI Assistant</span>
      <span className="chat-model">{s.model}</span>
    </div>
    <div className="chat-body">
      <div className="msg user"><p>{q}<span className={shown === 'ask' ? 'caret' : 'caret hide'} /></p></div>
      <AnimatePresence>
        {shown !== 'ask' && <motion.div key={`src-${idx}`} className="retrieval" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          <span className="ret-label"><Database size={13} /> {shown === 'search' ? '관련 문서 검색 중' : '검색 완료 · 근거 문서'}{shown === 'search' && <span className="ret-dots"><i /><i /><i /></span>}</span>
          <div className="ret-chips">{s.sources.map((src, i) => <motion.span key={src} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25 + i * 0.3 }}><FileText size={12} />{src}</motion.span>)}</div>
        </motion.div>}
        {shown === 'answer' && <motion.div key={`a-${idx}`} className="msg ai" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <span className="ai-avatar"><svg viewBox="0 0 64 64" width="16" height="16"><circle cx="24" cy="38" r="8.5" fill="none" stroke="#fff" strokeWidth="6" /><path d="M33 18V47M44 30V47A6.5 6.5 0 0 1 37.5 53.5" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" /><circle cx="44" cy="19" r="4.5" fill="#ea5421" /></svg></span>
          <p>{a}<span className={a.length < s.a.length ? 'caret' : 'caret hide'} /></p>
        </motion.div>}
      </AnimatePresence>
    </div>
    <div className="chat-input"><span>무엇이든 물어보세요…</span><Send size={16} /></div>
  </div>
}
