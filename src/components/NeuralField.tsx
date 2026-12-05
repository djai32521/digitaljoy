import { useEffect, useRef } from 'react'

type Node = { x: number; y: number; vx: number; vy: number; r: number }
type Pulse = { a: number; b: number; t: number }

/** Animated neural-network field for the hero background. */
export default function NeuralField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0
    let nodes: Node[] = []
    const pulses: Pulse[] = []
    const mouse = { x: -9999, y: -9999 }
    const LINK = 150

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas!.getBoundingClientRect()
      w = rect.width; h = rect.height
      canvas!.width = w * dpr; canvas!.height = h * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(110, (w * h) / 13000))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
      }))
    }

    function frame() {
      ctx!.clearRect(0, 0, w, h)
      for (const n of nodes) {
        if (!reduced) { n.x += n.vx; n.y += n.vy }
        if (n.x < 0 || n.x > w) n.vx *= -1
        if (n.y < 0 || n.y > h) n.vy *= -1
        const dx = mouse.x - n.x, dy = mouse.y - n.y, d = Math.hypot(dx, dy)
        if (d < 180 && d > 1) { n.x += dx / d * 0.25; n.y += dy / d * 0.25 }
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < LINK) {
            ctx!.strokeStyle = `rgba(120,160,225,${(1 - d / LINK) * 0.28})`
            ctx!.lineWidth = 0.7
            ctx!.beginPath(); ctx!.moveTo(a.x, a.y); ctx!.lineTo(b.x, b.y); ctx!.stroke()
            if (!reduced && pulses.length < 14 && Math.random() < 0.0009) pulses.push({ a: i, b: j, t: 0 })
          }
        }
      }
      for (let k = pulses.length - 1; k >= 0; k--) {
        const p = pulses[k], a = nodes[p.a], b = nodes[p.b]
        p.t += 0.018
        if (!a || !b || p.t >= 1) { pulses.splice(k, 1); continue }
        const x = a.x + (b.x - a.x) * p.t, y = a.y + (b.y - a.y) * p.t
        const g = ctx!.createRadialGradient(x, y, 0, x, y, 8)
        g.addColorStop(0, 'rgba(160,200,255,0.95)'); g.addColorStop(1, 'rgba(12,77,162,0)')
        ctx!.fillStyle = g; ctx!.beginPath(); ctx!.arc(x, y, 8, 0, Math.PI * 2); ctx!.fill()
      }
      for (const n of nodes) {
        ctx!.fillStyle = 'rgba(190,212,245,0.8)'
        ctx!.beginPath(); ctx!.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx!.fill()
      }
      if (!reduced) raf = requestAnimationFrame(frame)
    }

    const onMove = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    const onLeave = () => { mouse.x = mouse.y = -9999 }
    const onResize = () => { resize(); if (reduced) frame() }
    resize(); frame()
    window.addEventListener('resize', onResize)
    canvas.parentElement?.addEventListener('pointermove', onMove)
    canvas.parentElement?.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      canvas.parentElement?.removeEventListener('pointermove', onMove)
      canvas.parentElement?.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className="neural-field" aria-hidden="true" />
}
