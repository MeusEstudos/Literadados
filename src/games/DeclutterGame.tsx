import { useState } from 'react'
import type { DeclutterGame as Cfg } from '../types'
import { errorSound, successSound, tapSound, vibrate } from '../lib/feedback'
import { ResultBanner, type GameProps } from './common'
import { Icon } from '../components/Icon'

const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
const VALUES = [72, 78, 81, 76, 84, 88, 61, 86, 90, 93, 89, 97]
const META = 75
const RAINBOW = ['#e74c3c', '#e67e22', '#f1c40f', '#2ecc71', '#1abc9c', '#3498db', '#9b59b6', '#e84393', '#16a085', '#d35400', '#8e44ad', '#27ae60']

/** Ligar/desligar elementos visuais até o gráfico responder à pergunta com clareza. */
export function DeclutterGame({ config, book, onFinish }: GameProps<Cfg>) {
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(config.items.map((i) => [i.id, i.clutter])))
  const [tries, setTries] = useState(0)
  const [result, setResult] = useState<null | { ok: boolean; wrong: string[] }>(null)

  function check() {
    const wrong = config.items.filter((i) => on[i.id] === i.clutter)
    const t = tries + 1
    setTries(t)
    const ok = wrong.length === 0
    setResult({ ok, wrong: wrong.map((w) => `${w.label}: ${w.why}`) })
    onFinish(ok ? Math.max(40, 100 - (t - 1) * 15) : 0, ok)
    if (ok) {
      successSound()
      vibrate([20, 40, 20])
    } else {
      errorSound()
      vibrate(60)
    }
  }

  const is3d = on['3d']
  const grid = on['grade']
  const rainbow = on['arco']
  const legend = on['legenda']
  const meta = on['meta']
  const highlight = on['destaque']
  const title = on['titulo']

  const barColor = (i: number) => {
    if (rainbow) return RAINBOW[i]
    if (highlight) return VALUES[i] < META ? book.theme.primary : '#b9b4aa'
    return '#7d8aa3'
  }

  return (
    <div data-noflip>
      <div className="rounded-2xl bg-[#fbf3e0] p-2 gold-rule">
        <p className="px-1 font-display text-[0.95rem] font-bold text-[#2b2a3a]">
          {title ? 'Julho foi o único mês abaixo da meta' : 'Vendas 2026'}
        </p>
        <svg viewBox="0 0 130 70" className="w-full" role="img" aria-label="Gráfico de vendas mensais">
          {grid && [10, 20, 30, 40, 50, 60].map((y) => <line key={y} x1="8" x2="128" y1={y} y2={y} stroke="#555" strokeWidth=".6" />)}
          {VALUES.map((v, i) => {
            const h = (v / 100) * 55
            const x = 10 + i * 9.8
            const y = 62 - h
            return (
              <g key={i}>
                {is3d && (
                  <>
                    <polygon points={`${x + 6},${y} ${x + 8.5},${y - 2.5} ${x + 8.5},${62 - 2.5} ${x + 6},62`} fill="#000" opacity=".25" />
                    <polygon points={`${x},${y} ${x + 2.5},${y - 2.5} ${x + 8.5},${y - 2.5} ${x + 6},${y}`} fill="#fff" opacity=".45" />
                  </>
                )}
                <rect x={x} y={y} width="6" height={h} fill={barColor(i)} />
                <text x={x + 3} y="68" fontSize="4" textAnchor="middle" fill="#5b3a1e">
                  {MONTHS[i]}
                </text>
              </g>
            )
          })}
          {meta && (
            <>
              <line x1="8" x2="128" y1={62 - (META / 100) * 55} y2={62 - (META / 100) * 55} stroke="#24233a" strokeWidth=".7" strokeDasharray="2 1.2" />
              <text x="127" y={62 - (META / 100) * 55 - 1.5} fontSize="3.6" textAnchor="end" fill="#24233a">
                meta
              </text>
            </>
          )}
          {legend && (
            <g>
              <rect x="88" y="2" width="40" height="17" fill="#fff" stroke="#999" strokeWidth=".4" />
              {MONTHS.map((m, i) => (
                <g key={i}>
                  <rect x={90 + (i % 6) * 6.3} y={4 + Math.floor(i / 6) * 7} width="2.4" height="2.4" fill={rainbow ? RAINBOW[i] : '#7d8aa3'} />
                  <text x={93 + (i % 6) * 6.3} y={6.3 + Math.floor(i / 6) * 7} fontSize="2.6">
                    {m}
                  </text>
                </g>
              ))}
            </g>
          )}
        </svg>
      </div>
      <p className="mt-2 text-sm font-semibold">Pergunta do negócio: “{config.question}”</p>
      <div className="mt-2 space-y-1.5">
        {config.items.map((it) => (
          <label key={it.id} className="card flex min-h-11 cursor-pointer items-center justify-between gap-3 px-3 py-2 text-sm">
            <span className="flex items-center gap-1.5"><Icon name="lampiao" size={16} className="text-[#c8913e]" /> {it.label}</span>
            <input
              type="checkbox"
              className="h-5 w-5"
              style={{ accentColor: book.theme.primary }}
              checked={!!on[it.id]}
              onChange={(e) => {
                tapSound()
                setResult(null)
                setOn((s) => ({ ...s, [it.id]: e.target.checked }))
              }}
            />
          </label>
        ))}
      </div>
      <button className="btn btn-primary mt-3 w-full" onClick={check}>
        Apresentar ao Rei
      </button>
      {result && (
        <ResultBanner
          book={book}
          success={result.ok}
          message={result.ok ? config.success : `Ainda há ajustes: ${result.wrong.join(' · ')}`}
          onRetry={result.ok ? undefined : () => setResult(null)}
        />
      )}
    </div>
  )
}
