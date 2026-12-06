import { useState } from 'react'
import type { BudgetGame as Cfg } from '../types'
import { formatMs } from '../lib/math'
import { errorSound, successSound, tapSound, vibrate } from '../lib/feedback'
import { ResultBanner, type GameProps } from './common'
import { Icon } from '../components/Icon'

/** Escolher componentes de um pipeline respeitando o SLA de latência e a durabilidade. */
export function BudgetGame({ config, book, onFinish }: GameProps<Cfg>) {
  const [picks, setPicks] = useState<(number | null)[]>(config.stages.map(() => null))
  const [result, setResult] = useState<null | { ok: boolean; issues: string[] }>(null)

  const chosen = picks.map((p, i) => (p === null ? null : config.stages[i].options[p]))
  const total = chosen.reduce((s, o) => s + (o?.ms ?? 0), 0)
  const pct = Math.min(100, (total / config.slaMs) * 100)

  function check() {
    const issues: string[] = []
    if (total > config.slaMs) issues.push(`Latência total de ${formatMs(total)} estoura o limite de ${formatMs(config.slaMs)}.`)
    if (!chosen.some((o) => o?.durable)) issues.push('Sem um log durável, eventos se perdem se um consumidor cair.')
    const ok = issues.length === 0
    setResult({ ok, issues })
    onFinish(ok ? 100 : 40, ok)
    if (ok) {
      successSound()
      vibrate([20, 40, 20])
    } else {
      errorSound()
      vibrate(60)
    }
  }

  return (
    <div data-noflip>
      <div className="card mb-3 p-3">
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-display font-bold">Latência total</span>
          <span className="font-mono">
            {formatMs(total)} / {formatMs(config.slaMs)}
          </span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-black/10">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${pct}%`, background: total > config.slaMs ? '#c0392b' : `linear-gradient(90deg, ${book.theme.glow}, ${book.theme.accent})` }}
          />
        </div>
      </div>
      <div className="space-y-3">
        {config.stages.map((stage, si) => (
          <fieldset key={stage.name}>
            <legend className="mb-1 font-display text-sm font-bold uppercase tracking-wide" style={{ color: book.theme.primary }}>
              {si + 1}. {stage.name}
            </legend>
            <div className="grid gap-2">
              {stage.options.map((opt, oi) => {
                const on = picks[si] === oi
                return (
                  <button
                    key={opt.label}
                    onClick={() => {
                      tapSound()
                      setResult(null)
                      setPicks((p) => p.map((v, i) => (i === si ? oi : v)))
                    }}
                    className="flex items-center justify-between gap-2 rounded-xl border-2 px-3 py-2 text-left text-sm transition"
                    style={{
                      borderColor: on ? book.theme.primary : 'var(--page-line)',
                      background: on ? book.theme.ribbon : 'var(--card-bg)',
                      color: on ? '#2b2a3a' : undefined,
                    }}
                    aria-pressed={on}
                  >
                    <span>
                      <span className="font-semibold">{opt.label}</span>
                      {opt.durable && <span className="ml-1 inline-flex items-center gap-0.5 text-xs"><Icon name="boia" size={12} /> durável</span>}
                      <span className="block text-xs opacity-75">{opt.note}</span>
                    </span>
                    <span className="shrink-0 font-mono text-xs">{formatMs(opt.ms)}</span>
                  </button>
                )
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <button className="btn btn-primary mt-4 w-full" disabled={picks.some((p) => p === null)} onClick={check}>
        Mergulhar na corrente
      </button>
      {result && (
        <ResultBanner
          book={book}
          success={result.ok}
          message={result.ok ? config.success : result.issues.join(' ')}
          onRetry={result.ok ? undefined : () => setResult(null)}
        />
      )}
    </div>
  )
}
