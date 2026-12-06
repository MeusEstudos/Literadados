import { useMemo, useRef, useState } from 'react'
import type { SeparatorGame as Cfg } from '../types'
import { gaussian, mulberry32 } from '../lib/math'
import { successSound, vibrate } from '../lib/feedback'
import { ResultBanner, type GameProps } from './common'
import { Suit } from '../components/Icon'

type P = { x: number; y: number; c: 0 | 1 }

/** Arrastar duas bandeiras para traçar uma fronteira de decisão linear. */
export function SeparatorGame({ config, book, onFinish }: GameProps<Cfg>) {
  const points = useMemo<P[]>(() => {
    const r = mulberry32(42)
    const pts: P[] = []
    for (let i = 0; i < 22; i++) pts.push({ x: 32 + gaussian(r) * 11, y: 62 + gaussian(r) * 11, c: 0 })
    for (let i = 0; i < 22; i++) pts.push({ x: 68 + gaussian(r) * 11, y: 38 + gaussian(r) * 11, c: 1 })
    return pts.map((p) => ({ ...p, x: Math.min(95, Math.max(5, p.x)), y: Math.min(95, Math.max(5, p.y)) }))
  }, [])
  const [a, setA] = useState({ x: 12, y: 12 })
  const [b, setB] = useState({ x: 30, y: 88 })
  const [done, setDone] = useState(false)
  const svgRef = useRef<SVGSVGElement>(null)
  const dragging = useRef<'a' | 'b' | null>(null)

  const side = (p: { x: number; y: number }) => Math.sign((b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x))
  const raw = points.filter((p) => (side(p) > 0 ? 1 : 0) === p.c).length / points.length
  const flipped = raw < 0.5
  const acc = flipped ? 1 - raw : raw
  const predicted = (p: P) => ((side(p) > 0 ? 1 : 0) ^ (flipped ? 1 : 0)) as 0 | 1

  function toLocal(e: React.PointerEvent) {
    const r = svgRef.current!.getBoundingClientRect()
    return {
      x: Math.min(98, Math.max(2, ((e.clientX - r.left) / r.width) * 100)),
      y: Math.min(98, Math.max(2, ((e.clientY - r.top) / r.height) * 100)),
    }
  }

  // estende a linha até as bordas
  const dx = b.x - a.x
  const dy = b.y - a.y
  const L = 300
  const len = Math.hypot(dx, dy) || 1
  const ex = { x1: a.x - (dx / len) * L, y1: a.y - (dy / len) * L, x2: a.x + (dx / len) * L, y2: a.y + (dy / len) * L }

  function finish() {
    setDone(true)
    onFinish(Math.round(acc * 100), true)
    successSound()
    vibrate([20, 40, 20])
  }

  return (
    <div data-noflip>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-display font-bold">Acurácia do veredicto</span>
        <span className="font-mono font-bold" style={{ color: acc >= config.target ? '#2e8b57' : '#c0392b' }}>
          {(acc * 100).toFixed(0)}%
        </span>
      </div>
      <svg
        ref={svgRef}
        viewBox="0 0 100 100"
        className="aspect-square w-full touch-none select-none rounded-2xl gold-rule"
        style={{ background: `radial-gradient(circle at 30% 30%, ${book.theme.glow}33, transparent 70%), #fbf3e0` }}
        onPointerMove={(e) => {
          if (!dragging.current || done) return
          const p = toLocal(e)
          if (dragging.current === 'a') setA(p)
          else setB(p)
        }}
        onPointerUp={() => (dragging.current = null)}
        onPointerCancel={() => (dragging.current = null)}
        role="img"
        aria-label="Gráfico de dispersão com fronteira de decisão ajustável"
      >
        <line {...ex} stroke={book.theme.deep} strokeWidth="0.8" strokeDasharray="2 1.5" />
        {points.map((p, i) => {
          const wrong = predicted(p) !== p.c
          return (
            <g key={i}>
              {wrong && <circle cx={p.x} cy={p.y} r="3.6" fill="none" stroke="#c0392b" strokeWidth="0.6" />}
              <Suit suit={p.c === 0 ? 'copas' : 'espadas'} size={4.6} x={p.x} y={p.y} />
            </g>
          )
        })}
        {(['a', 'b'] as const).map((k) => {
          const h = k === 'a' ? a : b
          return (
            <g
              key={k}
              onPointerDown={(e) => {
                ;(e.target as Element).setPointerCapture?.(e.pointerId)
                dragging.current = k
                vibrate(8)
              }}
              style={{ cursor: 'grab' }}
            >
              <circle cx={h.x} cy={h.y} r="7" fill="transparent" />
              <circle cx={h.x} cy={h.y} r="3.4" fill={book.theme.primary} stroke="#f0cf7a" strokeWidth="0.9" />
              <path d={`M${h.x} ${h.y - 3} V${h.y - 10} H${h.x + 5} L${h.x + 3.6} ${h.y - 8.2} L${h.x + 5} ${h.y - 6.4} H${h.x}`} fill="#c0392b" stroke="#3a2412" strokeWidth="0.5" />
            </g>
          )
        })}
      </svg>
      <p className="mt-2 flex flex-wrap items-center gap-1 text-xs ink-muted"><Suit suit="copas" size={12} /> copas · <Suit suit="espadas" size={12} /> espadas · círculos vermelhos: classificados errado</p>
      {!done && (
        <button className="btn btn-primary mt-3 w-full" disabled={acc < config.target} onClick={finish}>
          {acc < config.target ? `Chegue a ${config.target * 100}% para proferir o veredicto` : 'Proferir o veredicto'}
        </button>
      )}
      {done && <ResultBanner book={book} success score={acc * 100} message={config.success} onRetry={() => setDone(false)} />}
    </div>
  )
}
