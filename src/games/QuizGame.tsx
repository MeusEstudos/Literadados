import { useState } from 'react'
import type { QuizGame as Cfg } from '../types'
import { errorSound, successSound, tapSound, vibrate } from '../lib/feedback'
import { ResultBanner, type GameProps } from './common'

/** Perguntas de múltipla escolha com explicação após cada resposta. */
export function QuizGame({ config, book, onFinish }: GameProps<Cfg>) {
  const [idx, setIdx] = useState(0)
  const [choice, setChoice] = useState<number | null>(null)
  const [correct, setCorrect] = useState(0)
  const [done, setDone] = useState<null | { score: number; ok: boolean }>(null)
  const q = config.questions[idx]

  function choose(i: number) {
    if (choice !== null) return
    setChoice(i)
    if (i === q.answer) {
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

  function retry() {
    setIdx(0)
    setChoice(null)
    setCorrect(0)
    setDone(null)
  }

  if (done)
    return (
      <ResultBanner
        book={book}
        success={done.ok}
        score={done.score}
        message={done.ok ? config.success : 'Acerte pelo menos 3 de 4 para vencer. Releia o capítulo e tente de novo!'}
        onRetry={retry}
      />
    )

  return (
    <div data-noflip>
      <div className="mb-2 flex items-center justify-between text-xs ink-muted">
        <span>
          Pergunta {idx + 1} de {config.questions.length}
        </span>
        <span>Acertos: {correct}</span>
      </div>
      <p className="font-display text-[1.05rem] font-bold leading-snug">{q.q}</p>
      <div className="mt-3 space-y-2">
        {q.options.map((opt, i) => {
          const state = choice === null ? null : i === q.answer ? 'ok' : i === choice ? 'bad' : 'dim'
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              className="flex min-h-12 w-full items-center gap-3 rounded-xl border-2 px-3 py-2 text-left text-[0.95rem] transition active:scale-[.99]"
              style={{
                borderColor: state === 'ok' ? '#2e8b57' : state === 'bad' ? '#c0392b' : 'var(--page-line)',
                background: state === 'ok' ? '#d4eedf' : state === 'bad' ? '#f6d3c8' : 'var(--card-bg)',
                color: state === 'ok' || state === 'bad' ? '#2b2a3a' : undefined,
                opacity: state === 'dim' ? 0.55 : 1,
              }}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display font-bold text-[#fff8e6]" style={{ background: book.theme.primary }}>
                {String.fromCharCode(65 + i)}
              </span>
              {opt}
            </button>
          )
        })}
      </div>
      {choice !== null && (
        <div className="pop mt-3 card p-3 text-[0.95rem]">
          <strong>{choice === q.answer ? 'Isso mesmo! ' : 'Não exatamente. '}</strong>
          {q.why}
        </div>
      )}
      <button className="btn btn-primary mt-3 w-full" disabled={choice === null} onClick={next}>
        {idx + 1 < config.questions.length ? 'Próxima porta' : 'Ver resultado'}
      </button>
    </div>
  )
}
