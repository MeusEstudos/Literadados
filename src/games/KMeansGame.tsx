import { useMemo, useState } from 'react'
import type { KMeansGame as Cfg } from '../types'
import { gaussian, kmeans, mulberry32, type Pt } from '../lib/math'
import { errorSound, successSound, tapSound, vibrate } from '../lib/feedback'
import { ResultBanner, type GameProps } from './common'

const PALETTE = ['#c0652f', '#1f6f78', '#6b3fa0', '#c8913e', '#2e8b57', '#b03a6b']

/** Variar o número de grupos (k), observar o K-Means e a curva do cotovelo, e escolher o k certo. */
export function KMeansGame({ config, book, onFinish }: GameProps<Cfg>) {
  const points = useMemo<Pt[]>(() => {
    const r = mulberry32(11)
    const centers = [
      { x: 26, y: 30 },
      { x: 72, y: 34 },
      { x: 48, y: 74 },
    ].slice(0, config.trueK)
    return centers.flatMap((c) => Array.from({ length: 18 }, () => ({ x: c.x + gaussian(r) * 7, y: c.y + gaussian(r) * 7 })))
  }, [config.trueK])
  const runs = useMemo(() => [1, 2, 3, 4, 5, 6].map((k) => kmeans(points, k)), [points])
  const [k, setK] = useState(1)
  const [wrong, setWrong] = useState(0)
  const [result, setResult] = useState<null | boolean>(null)
  const run = runs[k - 1]
  const maxI = runs[0].inertia

  function answer() {
    const ok = k === config.trueK
    setResult(ok)
    if (ok) {
      onFinish(Math.max(25, 100 - wrong * 25), true)
      successSound()
      vibrate([20, 40, 20])
    } else {
      setWrong((w) => w + 1)
      onFinish(0, false)
      errorSound()
      vibrate(60)
    }
  }

  return (
    <div data-noflip>
      <svg viewBox="0 0 100 100" className="aspect-square w-full rounded-2xl gold-rule" style={{ background: '#fbf3e0' }} role="img" aria-label={`Clusterização com K=${k}`}>
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="1.9" fill={PALETTE[run.labels[i]]} opacity=".85" />
        ))}
        {run.centers.map((c, i) => (
          <g key={i}>
            <circle cx={c.x} cy={c.y} r="5" fill="#fff8e6" stroke={PALETTE[i]} strokeWidth="1.2" />
            <text x={c.x} y={c.y + 1.8} fontSize="5" fontWeight="bold" textAnchor="middle" fill={PALETTE[i]}>
              {i + 1}
            </text>
          </g>
        ))}
      </svg>

      <div className="mt-3 flex items-center gap-3">
        <span className="font-display font-bold">K = {k}</span>
        <input
          type="range"
          min={1}
          max={6}
          value={k}
          onChange={(e) => {
            setK(Number(e.target.value))
            setResult(null)
            tapSound()
          }}
          className="flex-1"
          style={{ accentColor: book.theme.primary }}
          aria-label="Número de grupos K"
        />
      </div>

      <div className="card mt-3 p-3">
        <p className="text-xs font-semibold uppercase tracking-wide ink-muted">Curva do cotovelo (inércia)</p>
        <div className="mt-2 flex h-24 items-end gap-2">
          {runs.map((r, i) => (
            <button
              key={i}
              onClick={() => {
                setK(i + 1)
                setResult(null)
              }}
              className="flex flex-1 flex-col items-center justify-end gap-1"
              aria-label={`K=${i + 1}, inércia ${r.inertia.toFixed(0)}`}
            >
              <div
                className="w-full rounded-t-md transition-all"
                style={{ height: `${Math.max(4, (r.inertia / maxI) * 80)}px`, background: i + 1 === k ? book.theme.primary : `${book.theme.primary}55` }}
              />
              <span className="text-[10px] font-bold">{i + 1}</span>
            </button>
          ))}
        </div>
      </div>

      <button className="btn btn-primary mt-3 w-full" onClick={answer}>
        Servir o chá com {k} {k === 1 ? 'mesa' : 'mesas'}
      </button>
      {result !== null && (
        <ResultBanner
          book={book}
          success={result}
          message={
            result
              ? config.success
              : k < config.trueK
                ? 'Poucas mesas: grupos diferentes estão espremidos juntos. Veja onde a inércia para de cair rápido.'
                : 'Mesas demais: você está dividindo grupos naturais. A inércia quase não melhora depois do cotovelo.'
          }
          onRetry={result ? undefined : () => setResult(null)}
        />
      )}
    </div>
  )
}
