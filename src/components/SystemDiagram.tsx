import { useEffect, useMemo, useState } from 'react'
import type { Book, SystemLayer } from '../types'
import { tapSound, vibrate } from '../lib/feedback'

/** Diagrama interativo de arquitetura: toque nos nós e simule o fluxo de dados. */
export function SystemDiagram({ system, book }: { system: SystemLayer; book: Book }) {
  const [selected, setSelected] = useState<string>(system.nodes[0]?.id)
  const [step, setStep] = useState<number>(-1)
  // mantém os nós inteiros dentro do quadro (nós ocupam ~24% da largura)
  const byId = useMemo(
    () => Object.fromEntries(system.nodes.map((n) => [n.id, { ...n, x: 13 + n.x * 0.74, y: 9 + n.y * 0.82 }])),
    [system],
  )

  // ordem topológica simples para a simulação
  const order = useMemo(() => {
    const indeg: Record<string, number> = Object.fromEntries(system.nodes.map((n) => [n.id, 0]))
    system.edges.forEach(([, to]) => (indeg[to] += 1))
    const queue = system.nodes.filter((n) => indeg[n.id] === 0).map((n) => n.id)
    const out: string[] = []
    while (queue.length) {
      const id = queue.shift()!
      out.push(id)
      system.edges.filter(([f]) => f === id).forEach(([, to]) => {
        indeg[to] -= 1
        if (indeg[to] === 0) queue.push(to)
      })
    }
    system.nodes.forEach((n) => !out.includes(n.id) && out.push(n.id))
    return out
  }, [system])

  useEffect(() => {
    if (step < 0) return
    if (step >= order.length) {
      const t = setTimeout(() => setStep(-1), 1200)
      return () => clearTimeout(t)
    }
    setSelected(order[step])
    const t = setTimeout(() => setStep((s) => s + 1), 900)
    return () => clearTimeout(t)
  }, [step, order])

  const active = new Set(step >= 0 ? order.slice(0, step + 1) : [])
  const sel = byId[selected]

  return (
    <div className="space-y-3">
      <p className="text-sm ink-muted">{system.context}</p>
      <div
        className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl gold-rule"
        style={{
          background: `radial-gradient(ellipse at 30% 20%, ${book.theme.glow}55, transparent 60%), linear-gradient(160deg, ${book.theme.deep}, #10182a)`,
        }}
        data-noflip
      >
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {system.edges.map(([from, to]) => {
            const a = byId[from]
            const b = byId[to]
            if (!a || !b) return null
            const lit = active.has(from) && active.has(to)
            return (
              <g key={from + to}>
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#000" strokeOpacity=".35" strokeWidth="5" vectorEffect="non-scaling-stroke" />
                <line
                  className="flow-line"
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={lit ? book.theme.accent : '#f0cf7a'}
                  strokeOpacity={lit ? 1 : 0.7}
                  strokeWidth={lit ? 3 : 2}
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            )
          })}
        </svg>
        {system.nodes.map((raw) => {
          const n = byId[raw.id]
          const isSel = n.id === selected
          const lit = active.has(n.id)
          return (
            <button
              key={n.id}
              onClick={() => {
                setSelected(n.id)
                tapSound()
                vibrate(8)
              }}
              className="absolute flex w-[24%] flex-col items-center gap-0.5 rounded-xl px-1 py-1 text-center transition-transform"
              style={{
                left: `${n.x}%`,
                top: `${n.y}%`,
                background: isSel || lit ? '#fbf1d9' : 'rgba(246, 235, 211, 0.9)',
                boxShadow: isSel
                  ? `0 0 0 2px ${book.theme.accent}, 0 0 16px ${book.theme.accent}`
                  : '0 0 0 1.5px #5b3a1e, 0 3px 6px rgba(0,0,0,.35)',
                transform: `translate(-50%, -50%) scale(${isSel ? 1.06 : 1})`,
              }}
              aria-pressed={isSel}
            >
              <span className="text-lg leading-none" aria-hidden="true">{n.icon}</span>
              <span className="text-[10px] font-bold leading-tight text-[#2b2a3a] sm:text-xs">{n.label}</span>
            </button>
          )
        })}
      </div>
      <div className="flex gap-2">
        <button className="btn btn-primary flex-1 text-sm" onClick={() => setStep(0)} disabled={step >= 0}>
          ▶ Simular fluxo de dados
        </button>
      </div>
      {sel && (
        <div key={sel.id} className="card pop p-3">
          <div className="font-display font-bold">
            {sel.icon} {sel.label}
          </div>
          <p className="mt-1 text-[0.95rem] leading-relaxed">{sel.detail}</p>
        </div>
      )}
      <div className="card p-3">
        <div className="font-display text-sm font-bold uppercase tracking-wide" style={{ color: book.theme.primary }}>
          Estudo de caso
        </div>
        <p className="reading mt-1 text-[0.95em]">{system.caseStudy}</p>
      </div>
    </div>
  )
}
