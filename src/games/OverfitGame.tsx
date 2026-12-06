import { useEffect, useMemo, useState } from 'react'
import type { OverfitGame as Cfg } from '../types'
import { gaussian, mse, mulberry32, polyfit } from '../lib/math'
import { errorSound, successSound, tapSound, vibrate } from '../lib/feedback'
import { ResultBanner, type GameProps } from './common'
import { Icon } from '../components/Icon'

const MAX_DEG = 12

/** Ajustar o grau do polinômio e encontrar o menor erro de validação antes do tempo acabar. */
export function OverfitGame({ config, book, onFinish }: GameProps<Cfg>) {
  const data = useMemo(() => {
    const r = mulberry32(5)
    const f = (x: number) => Math.sin(Math.PI * x * 1.1) * 0.8 + 0.25 * x
    const mk = (n: number) =>
      Array.from({ length: n }, () => {
        const x = r() * 2 - 1
        return { x, y: f(x) + gaussian(r) * 0.18 }
      })
    return { train: mk(16), val: mk(30) }
  }, [])
  const fits = useMemo(
    () =>
      Array.from({ length: MAX_DEG }, (_, i) => {
        const deg = i + 1
        const fn = polyfit(data.train.map((p) => p.x), data.train.map((p) => p.y), deg)
        return {
          deg,
          fn,
          train: mse(fn, data.train.map((p) => p.x), data.train.map((p) => p.y)),
          val: mse(fn, data.val.map((p) => p.x), data.val.map((p) => p.y)),
        }
      }),
    [data],
  )
  const best = Math.min(...fits.map((f) => f.val))
  const [deg, setDeg] = useState(1)
  const [time, setTime] = useState(config.seconds)
  const [started, setStarted] = useState(false)
  const [result, setResult] = useState<null | { ok: boolean; msg: string; score: number }>(null)

  useEffect(() => {
    if (!started || result) return
    if (time <= 0) {
      setResult({ ok: false, msg: '“Cortem-lhe a cabeça!” A Rainha chegou antes da sua escolha. Tente de novo.', score: 0 })
      onFinish(0, false)
      errorSound()
      vibrate([60, 40, 60])
      return
    }
    const t = setTimeout(() => setTime((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [started, time, result, onFinish])

  const cur = fits[deg - 1]
  const toX = (x: number) => ((x + 1) / 2) * 100
  const toY = (y: number) => 50 - y * 34
  const curve = Array.from({ length: 121 }, (_, i) => {
    const x = -1 + (i / 120) * 2
    return `${toX(x).toFixed(2)},${Math.min(110, Math.max(-10, toY(cur.fn(x)))).toFixed(2)}`
  }).join(' ')
  const maxErr = Math.min(0.6, Math.max(...fits.map((f) => f.val)))

  function confirm() {
    const ok = cur.val <= best * 1.15
    const score = ok ? Math.round(60 + (40 * time) / config.seconds) : 20
    const msg = ok
      ? config.success
      : cur.train < cur.val * 0.6
        ? 'Alice gigante! O modelo decorou o ruído do treino: erro de treino baixo, validação alta (overfitting).'
        : 'Alice minúscula! O modelo é simples demais e erra até no treino (underfitting).'
    setResult({ ok, msg, score })
    onFinish(score, ok)
    if (ok) {
      successSound()
      vibrate([20, 40, 20])
    } else {
      errorSound()
      vibrate(60)
    }
  }

  function retry() {
    setResult(null)
    setTime(config.seconds)
    setStarted(true)
    setDeg(1)
  }

  return (
    <div data-noflip>
      <div className="mb-2 flex items-center justify-between">
        <span className="chip"><Icon name="ampulheta" size={13} /> {started ? `${time}s` : `${config.seconds}s`}</span>
        <span className="chip"><Icon name="coroa" size={13} /> {started && !result ? 'A Rainha se aproxima…' : 'Rainha ausente'}</span>
      </div>
      <svg viewBox="0 0 100 100" className="aspect-[4/3] w-full rounded-2xl gold-rule" preserveAspectRatio="none" style={{ background: '#fbf3e0' }} role="img" aria-label={`Ajuste polinomial de grau ${deg}`}>
        <polyline points={curve} fill="none" stroke={book.theme.primary} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        {data.train.map((p, i) => (
          <circle key={'t' + i} cx={toX(p.x)} cy={toY(p.y)} r="1.6" fill="#24233a" />
        ))}
        {data.val.map((p, i) => (
          <circle key={'v' + i} cx={toX(p.x)} cy={toY(p.y)} r="1.4" fill="none" stroke="#c0652f" strokeWidth="0.5" />
        ))}
      </svg>
      <p className="mt-1 text-xs ink-muted">Pontos cheios: treino · pontos vazados: validação · linha: modelo</p>

      <div className="mt-3 flex items-center gap-3">
        <span className="w-24 font-display font-bold">Grau {deg}</span>
        <input
          type="range"
          min={1}
          max={MAX_DEG}
          value={deg}
          disabled={!started || !!result}
          onChange={(e) => {
            setDeg(Number(e.target.value))
            tapSound()
          }}
          className="flex-1"
          style={{ accentColor: book.theme.primary }}
          aria-label="Grau do polinômio"
        />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 text-center text-sm">
        <div className="card p-2">
          <div className="text-xs ink-muted">Erro de treino</div>
          <div className="font-mono font-bold">{cur.train.toFixed(3)}</div>
        </div>
        <div className="card p-2">
          <div className="text-xs ink-muted">Erro de validação</div>
          <div className="font-mono font-bold" style={{ color: cur.val <= best * 1.15 ? '#2e8b57' : '#c0392b' }}>
            {cur.val > 9 ? '>9' : cur.val.toFixed(3)}
          </div>
        </div>
      </div>
      {started && (
        <div className="card mt-2 p-2">
          <div className="flex h-16 items-end gap-1">
            {fits.map((f) => (
              <div key={f.deg} className="flex flex-1 items-end gap-[1px]" title={`grau ${f.deg}`}>
                <div className="flex-1 rounded-t-sm bg-[#24233a]/70" style={{ height: `${Math.min(60, (f.train / maxErr) * 60)}px` }} />
                <div
                  className="flex-1 rounded-t-sm"
                  style={{ height: `${Math.min(60, (f.val / maxErr) * 60)}px`, background: f.deg === deg ? book.theme.primary : '#c0652f99' }}
                />
              </div>
            ))}
          </div>
          <p className="mt-1 text-[10px] ink-muted">Barras escuras: treino · coloridas: validação, por grau (de 1 a 12)</p>
        </div>
      )}
      {!started && (
        <button className="btn btn-primary mt-3 w-full" onClick={() => setStarted(true)}>
          <Icon name="play" size={16} /> Começar (a Rainha vem aí!)
        </button>
      )}
      {started && !result && (
        <button className="btn btn-primary mt-3 w-full" onClick={confirm}>
          <Icon name="chave" size={16} /> Este é o tamanho certo
        </button>
      )}
      {result && <ResultBanner book={book} success={result.ok} score={result.score} message={result.msg} onRetry={retry} />}
    </div>
  )
}
