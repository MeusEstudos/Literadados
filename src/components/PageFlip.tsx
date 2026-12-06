import { useCallback, useEffect, useRef, useState } from 'react'
import { pageFlipSound, vibrate } from '../lib/feedback'

/**
 * Virada de página realista em CSS 3D (sem dependências):
 * a folha gira em torno da lombada (rotateY) acompanhando o dedo, com sombras dinâmicas
 * na página de baixo, sombreamento da própria folha e verso de papel.
 * O conteúdo continua 100% interativo quando a página está parada.
 */

type Turn = { dir: 1 | -1; p: number }

const INTERACTIVE = '[data-noflip], button, input, textarea, select, a, label, [role="slider"]'
const ease = (t: number) => 1 - (1 - t) ** 3

export function PageFlip({
  index,
  count,
  onChange,
  renderPage,
  pageKey,
}: {
  index: number
  count: number
  onChange: (next: number) => void
  /** isStatic = cópia não interativa usada na folha que está virando */
  renderPage: (i: number, isStatic: boolean, scrollTop?: number) => React.ReactNode
  pageKey: (i: number) => string
}) {
  const [turn, setTurn] = useState<Turn | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollTopRef = useRef(0)
  const anim = useRef<number | null>(null)
  const drag = useRef<{ x: number; y: number; t: number; active: boolean; id: number } | null>(null)

  const captureScroll = () => {
    const sc = containerRef.current?.querySelector<HTMLElement>('[data-page-scroll="live"]')
    scrollTopRef.current = sc?.scrollTop ?? 0
  }

  const animate = useCallback(
    (dir: 1 | -1, from: number, to: 0 | 1) => {
      if (anim.current) cancelAnimationFrame(anim.current)
      const start = performance.now()
      const dur = 120 + 480 * Math.abs(to - from)
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / dur)
        const p = from + (to - from) * ease(t)
        setTurn({ dir, p })
        if (t < 1) anim.current = requestAnimationFrame(step)
        else {
          anim.current = null
          if (to === 1) onChange(index + dir)
          setTurn(null)
        }
      }
      anim.current = requestAnimationFrame(step)
    },
    [index, onChange],
  )

  const flip = useCallback(
    (dir: 1 | -1) => {
      if (turn || anim.current) return
      const target = index + dir
      if (target < 0 || target >= count) {
        vibrate(30)
        return
      }
      captureScroll()
      pageFlipSound()
      vibrate(10)
      animate(dir, 0, 1)
    },
    [turn, index, count, animate],
  )

  // API imperativa simples via evento (botões da barra inferior)
  useEffect(() => {
    const on = (e: Event) => flip((e as CustomEvent<1 | -1>).detail)
    window.addEventListener('literadados:flip', on)
    return () => window.removeEventListener('literadados:flip', on)
  }, [flip])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input, textarea')) return
      if (e.key === 'ArrowRight') flip(1)
      if (e.key === 'ArrowLeft') flip(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [flip])

  useEffect(() => () => void (anim.current && cancelAnimationFrame(anim.current)), [])

  function onPointerDown(e: React.PointerEvent) {
    if (anim.current || turn) return
    if ((e.target as HTMLElement).closest(INTERACTIVE)) return
    drag.current = { x: e.clientX, y: e.clientY, t: performance.now(), active: false, id: e.pointerId }
  }

  function onPointerMove(e: React.PointerEvent) {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    const width = containerRef.current?.clientWidth ?? 360
    if (!d.active) {
      if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy) * 1.4) {
        if (Math.abs(dy) > 16) drag.current = null // é rolagem vertical
        return
      }
      const dir: 1 | -1 = dx < 0 ? 1 : -1
      if (index + dir < 0 || index + dir >= count) {
        drag.current = null
        return
      }
      d.active = true
      captureScroll()
      pageFlipSound()
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
      setTurn({ dir, p: 0 })
    }
    setTurn((t) => (t ? { dir: t.dir, p: Math.min(1, Math.max(0, (t.dir === 1 ? -dx : dx) / (width * 0.95))) } : t))
  }

  function onPointerUp(e: React.PointerEvent) {
    const d = drag.current
    drag.current = null
    if (!d?.active || !turn) return
    const dx = e.clientX - d.x
    const v = dx / Math.max(1, performance.now() - d.t)
    const fast = turn.dir === 1 ? v < -0.45 : v > 0.45
    if (turn.p > 0.33 || fast) {
      vibrate(10)
      animate(turn.dir, turn.p, 1)
    } else animate(turn.dir, turn.p, 0)
  }

  // ---------- renderização ----------
  const baseIndex = turn ? (turn.dir === 1 ? index + 1 : index) : index
  const leafIndex = turn ? (turn.dir === 1 ? index : index - 1) : -1
  const angle = turn ? (turn.dir === 1 ? -180 * turn.p : -180 * (1 - turn.p)) : 0
  const abs = Math.abs(angle)
  const frontShade = Math.min(0.5, (abs / 90) * 0.42)
  const backShade = Math.min(0.5, ((180 - abs) / 90) * 0.42)
  const baseShadow = turn ? Math.sin(Math.PI * Math.min(1, abs / 180)) * 0.55 : 0

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full select-none"
      style={{ perspective: '2000px', touchAction: 'pan-y' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {/* página de baixo (permanece montada para preservar estado) */}
      <div key={pageKey(baseIndex)} className="absolute inset-0" {...(turn ? { inert: true } : {})}>
        {renderPage(baseIndex, false)}
        {turn && (
          <div
            className="pointer-events-none absolute inset-0 rounded-[10px]"
            style={{
              background: `linear-gradient(90deg, rgba(30,18,6,${baseShadow}) 0%, rgba(30,18,6,${baseShadow * 0.35}) 35%, transparent 70%)`,
            }}
          />
        )}
      </div>

      {/* folha virando */}
      {turn && leafIndex >= 0 && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            transformOrigin: 'left center',
            transformStyle: 'preserve-3d',
            transform: `rotateY(${angle}deg)`,
            zIndex: 20,
          }}
        >
          <div
            className="absolute inset-0 overflow-hidden rounded-[10px]"
            style={{ backfaceVisibility: 'hidden', boxShadow: `${-8 + abs / 12}px 0 ${18 + abs / 6}px rgba(30,18,6,${0.15 + frontShade * 0.4})` }}
          >
            {renderPage(leafIndex, true, turn.dir === 1 ? scrollTopRef.current : 0)}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(90deg, rgba(30,18,6,${frontShade}) 0%, rgba(30,18,6,${frontShade * 0.5}) 40%, rgba(255,250,235,${0.25 * (abs / 90)}) 85%, rgba(30,18,6,${frontShade * 0.6}) 100%)`,
              }}
            />
          </div>
          <div
            className="paper-back absolute inset-0 rounded-[10px]"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div
              className="absolute inset-0 rounded-[10px]"
              style={{ background: `linear-gradient(270deg, rgba(30,18,6,${backShade}) 0%, transparent 45%, rgba(255,250,235,.18) 90%)` }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export const requestFlip = (dir: 1 | -1) => window.dispatchEvent(new CustomEvent('literadados:flip', { detail: dir }))
