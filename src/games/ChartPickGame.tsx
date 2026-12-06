import { useState } from 'react'
import type { ChartKind, ChartPickGame as Cfg } from '../types'
import { errorSound, successSound, tapSound, vibrate } from '../lib/feedback'
import { ResultBanner, type GameProps } from './common'

const LABEL: Record<ChartKind, string> = {
  linha: 'Linha',
  barras: 'Barras',
  pizza: 'Pizza',
  dispersao: 'Dispersão',
  'barras-empilhadas': 'Barras empilhadas',
  'mapa-calor': 'Mapa de calor',
}

/** Miniatura de gráfico (barras, linha, pizza etc.) usada como opção no jogo. */
export function MiniChart({ kind, color }: { kind: ChartKind; color: string }) {
  return (
    <svg viewBox="0 0 60 40" className="h-14 w-full" aria-hidden="true">
      <path d="M6 34h50M6 4v30" stroke="#5b3a1e" strokeWidth="1" opacity=".5" />
      {kind === 'linha' && <polyline points="8,30 16,26 24,28 32,18 40,20 48,10 54,8" fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round" />}
      {kind === 'barras' && [26, 18, 14, 10, 7, 4].map((h, i) => <rect key={i} x={9 + i * 8} y={34 - (30 - h)} width="6" height={30 - h} fill={i === 0 ? color : `${color}88`} rx="1" />)}
      {kind === 'pizza' && (
        <g transform="translate(31 20)">
          <circle r="13" fill={`${color}55`} />
          <path d="M0 0 L0 -13 A13 13 0 0 1 12.4 4 Z" fill={color} />
          <path d="M0 0 L12.4 4 A13 13 0 0 1 -6 11.5 Z" fill={`${color}99`} />
        </g>
      )}
      {kind === 'dispersao' &&
        [
          [10, 30], [14, 27], [18, 28], [22, 23], [26, 24], [30, 19], [34, 20], [38, 15], [42, 16], [46, 11], [50, 9], [20, 30], [40, 22],
        ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.8" fill={color} />)}
      {kind === 'barras-empilhadas' &&
        [0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={10 + i * 9} y={20 - i * 2} width="6" height={14 + i * 2} fill={color} />
            <rect x={10 + i * 9} y={12 - i * 2} width="6" height="8" fill={`${color}77`} />
          </g>
        ))}
      {kind === 'mapa-calor' &&
        Array.from({ length: 24 }).map((_, i) => {
          const c = i % 6
          const r = Math.floor(i / 6)
          const v = (Math.sin(c * 1.3 + r) + 1) / 2
          return <rect key={i} x={8 + c * 8} y={6 + r * 7} width="7" height="6" fill={color} opacity={0.15 + v * 0.85} />
        })}
    </svg>
  )
}

/** Escolher o tipo de gráfico mais adequado para cada pergunta de negócio. */
export function ChartPickGame({ config, book, onFinish }: GameProps<Cfg>) {
  const [idx, setIdx] = useState(0)
  const [choice, setChoice] = useState<ChartKind | null>(null)
  const [correct, setCorrect] = useState(0)
  const [done, setDone] = useState<null | { score: number; ok: boolean }>(null)
  const q = config.questions[idx]

  function choose(k: ChartKind) {
    if (choice) return
    setChoice(k)
    if (k === q.answer) {
      setCorrect((c) => c + 1)
      tapSound()
      vibrate(10)
    } else {
      errorSound()
      vibrate(60)
    }
  }

  function next() {
    if (idx + 1 < config.questions.length) {
      setIdx(idx + 1)
      setChoice(null)
      return
    }
    const score = (correct / config.questions.length) * 100
    const ok = score >= 75
    setDone({ score, ok })
    onFinish(score, ok)
    if (ok) successSound()
  }

  if (done)
    return (
      <ResultBanner
        book={book}
        success={done.ok}
        score={done.score}
        message={done.ok ? config.success : '“Este carneiro está doente!” Acerte pelo menos 3 de 4 desenhos.'}
        onRetry={() => {
          setIdx(0)
          setChoice(null)
          setCorrect(0)
          setDone(null)
        }}
      />
    )

  return (
    <div data-noflip>
      <div className="mb-2 flex justify-between text-xs ink-muted">
        <span>
          Pedido {idx + 1} de {config.questions.length}
        </span>
        <span>Acertos: {correct}</span>
      </div>
      <p className="font-display text-[1.05rem] font-bold leading-snug">“{q.q}”</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {q.options.map((k) => {
          const state = !choice ? null : k === q.answer ? 'ok' : k === choice ? 'bad' : 'dim'
          return (
            <button
              key={k}
              onClick={() => choose(k)}
              className="rounded-xl border-2 p-2 transition active:scale-95"
              style={{
                borderColor: state === 'ok' ? '#2e8b57' : state === 'bad' ? '#c0392b' : 'var(--page-line)',
                background: state === 'ok' ? '#d4eedf' : state === 'bad' ? '#f6d3c8' : '#fbf3e0',
                opacity: state === 'dim' ? 0.5 : 1,
                color: '#2b2a3a',
              }}
            >
              <MiniChart kind={k} color={book.theme.primary} />
              <span className="text-sm font-bold">{LABEL[k]}</span>
            </button>
          )
        })}
      </div>
      {choice && <p className="pop card mt-3 p-3 text-[0.95rem]">{q.why}</p>}
      <button className="btn btn-primary mt-3 w-full" disabled={!choice} onClick={next}>
        {idx + 1 < config.questions.length ? 'Próximo desenho' : 'Ver resultado'}
      </button>
    </div>
  )
}
