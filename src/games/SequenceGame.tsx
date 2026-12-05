import { useMemo, useState } from 'react'
import type { SequenceGame as Cfg } from '../types'
import { shuffle } from '../lib/math'
import { errorSound, successSound, tapSound, vibrate } from '../lib/feedback'
import { ResultBanner, type GameProps } from './common'

/** Ordenar etapas (tubulações de um pipeline / cadeia de porquês), evitando as peças falsas. */
export function SequenceGame({ config, book, onFinish }: GameProps<Cfg>) {
  const [round, setRound] = useState(0)
  const pool = useMemo(() => shuffle([...config.steps, ...config.decoys]), [config, round])
  const [placed, setPlaced] = useState<string[]>([])
  const [checked, setChecked] = useState<null | { ok: boolean; score: number }>(null)
  const [shake, setShake] = useState(false)

  const n = config.steps.length

  function toggle(item: string) {
    if (checked) return
    tapSound()
    vibrate(8)
    setPlaced((p) => (p.includes(item) ? p.filter((x) => x !== item) : p.length < n ? [...p, item] : p))
  }

  function check() {
    const correct = placed.filter((s, i) => config.steps[i] === s).length
    const score = (correct / n) * 100
    const ok = correct === n
    setChecked({ ok, score })
    onFinish(score, ok)
    if (ok) {
      successSound()
      vibrate([20, 40, 20])
    } else {
      errorSound()
      vibrate(60)
      setShake(true)
      setTimeout(() => setShake(false), 350)
    }
  }

  function retry() {
    setPlaced([])
    setChecked(null)
    setRound((r) => r + 1)
  }

  return (
    <div data-noflip>
      <ol className={`space-y-0 ${shake ? 'shake' : ''}`} aria-label="Pipeline montado">
        {Array.from({ length: n }).map((_, i) => {
          const item = placed[i]
          const status = checked && item ? (config.steps[i] === item ? 'ok' : 'bad') : null
          return (
            <li key={i} className="flex flex-col items-center">
              <button
                onClick={() => item && toggle(item)}
                className="flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[0.95rem] transition-colors"
                style={{
                  background: item ? (status === 'bad' ? '#f6d3c8' : status === 'ok' ? '#d4eedf' : '#fff6e2') : 'transparent',
                  border: `2px ${item ? 'solid' : 'dashed'} ${status === 'bad' ? '#c0392b' : status === 'ok' ? '#2e8b57' : '#b07a43'}`,
                  color: '#2b2a3a',
                }}
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display font-bold text-[#fff8e6]"
                  style={{ background: book.theme.primary }}
                >
                  {i + 1}
                </span>
                <span className={item ? '' : 'italic opacity-60'}>{item ?? 'Encaixe uma peça aqui'}</span>
                {status === 'bad' && config.decoys.includes(item!) && <span className="ml-auto text-xs font-bold text-[#c0392b]">cano furado!</span>}
              </button>
              {i < n - 1 && (
                <div className="h-4 w-3 rounded-sm" style={{ background: 'linear-gradient(90deg,#8a5a2b,#c8913e,#8a5a2b)' }} aria-hidden="true" />
              )}
            </li>
          )
        })}
      </ol>

      <div className="mt-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide ink-muted">Peças disponíveis</p>
        <div className="flex flex-wrap gap-2">
          {pool.map((item) => {
            const used = placed.includes(item)
            return (
              <button
                key={item}
                onClick={() => toggle(item)}
                disabled={used || !!checked}
                className="rounded-full border-2 px-3 py-2 text-left text-sm font-semibold transition active:scale-95 disabled:opacity-30"
                style={{ borderColor: book.theme.primary, background: 'var(--card-bg)' }}
              >
                🔩 {item}
              </button>
            )
          })}
        </div>
      </div>

      {!checked && (
        <button className="btn btn-primary mt-4 w-full" disabled={placed.length < n} onClick={check}>
          Abrir as válvulas
        </button>
      )}
      {checked && (
        <ResultBanner
          book={book}
          success={checked.ok}
          score={checked.score}
          message={checked.ok ? config.success : 'Algumas conexões estão na ordem errada ou são canos furados. Ajuste e tente de novo.'}
          onRetry={retry}
        />
      )}
    </div>
  )
}
