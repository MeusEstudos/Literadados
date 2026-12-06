import { useState } from 'react'
import type { BayesGame as Cfg } from '../types'
import { errorSound, successSound, vibrate } from '../lib/feedback'
import { ResultBanner, type GameProps } from './common'

/** Estimar a probabilidade posterior com um controle deslizante e ver a árvore de frequências. */
export function BayesGame({ config, book, onFinish }: GameProps<Cfg>) {
  const [guess, setGuess] = useState(50)
  const [attempts, setAttempts] = useState(0)
  const [result, setResult] = useState<null | boolean>(null)

  const pos = config.sensitivity * config.prior + config.falsePositive * (1 - config.prior)
  const posterior = (config.sensitivity * config.prior) / pos
  const N = 1000
  const withCat = N * config.prior
  const truePos = withCat * config.sensitivity
  const falsePos = (N - withCat) * config.falsePositive

  function check() {
    const ok = Math.abs(guess / 100 - posterior) <= 0.05
    const a = attempts + 1
    setAttempts(a)
    setResult(ok)
    onFinish(ok ? Math.max(40, 100 - (a - 1) * 20) : 0, ok)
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
      <p className="card p-3 text-[0.95rem] leading-relaxed">{config.scenario}</p>
      <div className="mt-4 text-center">
        <div className="font-display text-5xl font-extrabold" style={{ color: book.theme.primary }}>
          {guess}%
        </div>
        <svg viewBox="0 0 100 50" className="mx-auto mt-1 h-12 w-24 transition-opacity" style={{ opacity: 0.2 + (guess / 100) * 0.8 }} aria-hidden="true">
          <ellipse cx="30" cy="14" rx="9" ry="7" fill="#f5c542" stroke="#3a2412" strokeWidth="2" />
          <ellipse cx="70" cy="14" rx="9" ry="7" fill="#f5c542" stroke="#3a2412" strokeWidth="2" />
          <ellipse cx="30" cy="14" rx="2.5" ry="6" fill="#3a2412" />
          <ellipse cx="70" cy="14" rx="2.5" ry="6" fill="#3a2412" />
          <path d="M12 28 Q50 60 88 28 Q50 42 12 28Z" fill="#fff" stroke="#3a2412" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
        <input
          type="range"
          min={0}
          max={100}
          value={guess}
          onChange={(e) => {
            setGuess(Number(e.target.value))
            setResult(null)
          }}
          className="mt-2 w-full"
          style={{ accentColor: book.theme.primary }}
          aria-label="Sua estimativa da probabilidade posterior"
        />
        <div className="flex justify-between text-xs ink-muted">
          <span>0% · o Gato não está</span>
          <span>100% · certeza</span>
        </div>
      </div>
      <button className="btn btn-primary mt-3 w-full" onClick={check}>
        Revelar o Gato
      </button>

      {result !== null && (
        <div className="pop mt-3 card p-3 text-sm">
          <p className="font-display font-bold">Árvore de frequências (em {N} árvores)</p>
          <div className="mt-2 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-lg p-2" style={{ background: `${book.theme.accent}55` }}>
                            <div className="font-bold">{withCat.toFixed(0)} com o Gato</div>
              <div>{truePos.toFixed(1)} sorrisos verdadeiros</div>
            </div>
            <div className="rounded-lg bg-black/5 p-2">
                            <div className="font-bold">{(N - withCat).toFixed(0)} vazias</div>
              <div>{falsePos.toFixed(1)} falsos sorrisos</div>
            </div>
          </div>
          <p className="mt-2">
            P(Gato | sorriso) = {truePos.toFixed(1)} ÷ ({truePos.toFixed(1)} + {falsePos.toFixed(1)}) ≈{' '}
            <strong>{(posterior * 100).toFixed(1)}%</strong>
          </p>
        </div>
      )}
      {result !== null && (
        <ResultBanner
          book={book}
          success={result}
          message={result ? config.success : 'Lembre-se da taxa-base: há muito mais árvores vazias do que gatos. Tente de novo!'}
          onRetry={result ? undefined : () => setResult(null)}
        />
      )}
    </div>
  )
}
