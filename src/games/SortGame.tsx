import { useMemo, useState } from 'react'
import type { SortGame as Cfg } from '../types'
import { shuffle } from '../lib/math'
import { errorSound, successSound, tapSound, vibrate } from '../lib/feedback'
import { ResultBanner, type GameProps } from './common'

/** Classificar itens em compartimentos: toque no item e depois no compartimento. */
export function SortGame({ config, book, onFinish }: GameProps<Cfg>) {
  const [round, setRound] = useState(0)
  const items = useMemo(() => shuffle(config.items), [config, round])
  const [placed, setPlaced] = useState<Record<string, string>>({})
  const [selected, setSelected] = useState<string | null>(items[0]?.label ?? null)
  const [mistakes, setMistakes] = useState(0)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)
  const [done, setDone] = useState<null | number>(null)

  const remaining = items.filter((i) => !placed[i.label])

  function drop(bucketId: string) {
    if (!selected || done !== null) return
    const item = items.find((i) => i.label === selected)!
    if (item.bucket === bucketId) {
      tapSound()
      vibrate(10)
      const next = { ...placed, [item.label]: bucketId }
      setPlaced(next)
      setFeedback({ ok: true, text: `✓ ${item.why}` })
      const rest = items.filter((i) => !next[i.label])
      setSelected(rest[0]?.label ?? null)
      if (!rest.length) {
        const score = Math.max(0, 100 - mistakes * 15)
        setDone(score)
        onFinish(score, true)
        successSound()
        vibrate([20, 40, 20])
      }
    } else {
      errorSound()
      vibrate(60)
      setMistakes((m) => m + 1)
      setFeedback({ ok: false, text: `✗ Não é bem aí. Pense de novo: “${item.label}”.` })
    }
  }

  function retry() {
    setPlaced({})
    setMistakes(0)
    setFeedback(null)
    setDone(null)
    setRound((r) => r + 1)
    setSelected(null)
  }

  return (
    <div data-noflip>
      <div className="flex flex-wrap gap-2" aria-label="Itens a classificar">
        {remaining.map((i) => (
          <button
            key={i.label}
            onClick={() => {
              setSelected(i.label)
              tapSound()
            }}
            className="rounded-xl border-2 px-3 py-2 text-left text-sm font-semibold transition active:scale-95"
            style={{
              borderColor: selected === i.label ? book.theme.primary : 'var(--page-line)',
              background: selected === i.label ? book.theme.ribbon : 'var(--card-bg)',
              color: selected === i.label ? '#2b2a3a' : undefined,
              boxShadow: selected === i.label ? `0 0 0 3px ${book.theme.accent}66` : undefined,
            }}
            aria-pressed={selected === i.label}
          >
            {i.label}
          </button>
        ))}
        {!remaining.length && <p className="text-sm ink-muted">Todos os itens foram classificados.</p>}
      </div>

      {feedback && (
        <p key={feedback.text} className={`pop mt-3 rounded-lg px-3 py-2 text-sm ${feedback.ok ? 'bg-[#d4eedf] text-[#1d5a37]' : 'bg-[#f6d3c8] text-[#7a2618]'}`}>
          {feedback.text}
        </p>
      )}

      <div className={`mt-3 grid gap-2 ${config.buckets.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {config.buckets.map((b) => {
          const inside = items.filter((i) => placed[i.label] === b.id)
          return (
            <button
              key={b.id}
              onClick={() => drop(b.id)}
              className="flex min-h-32 flex-col items-stretch rounded-2xl p-2 text-left transition active:scale-[.98]"
              style={{
                background: `linear-gradient(170deg, ${book.theme.deep}, ${book.theme.primary})`,
                boxShadow: 'inset 0 0 0 2px rgba(240,207,122,.55), 0 4px 10px rgba(0,0,0,.2)',
                color: '#fff8e6',
              }}
            >
              <span className="text-center text-xl" aria-hidden="true">{b.icon}</span>
              <span className="hyphens-auto break-words text-center font-display text-[0.8rem] font-bold leading-tight" lang="pt-BR">{b.label}</span>
              <span className="mt-1 space-y-1">
                {inside.map((i) => (
                  <span key={i.label} className="pop block rounded-md bg-[#fff8e6]/90 px-1.5 py-1 text-[10.5px] leading-tight text-[#2b2a3a]">
                    {i.label}
                  </span>
                ))}
              </span>
            </button>
          )
        })}
      </div>
      <p className="mt-2 text-center text-xs ink-muted">Erros: {mistakes}</p>
      {done !== null && <ResultBanner book={book} success score={done} message={config.success} onRetry={retry} />}
    </div>
  )
}
