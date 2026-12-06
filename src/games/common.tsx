import type { Book } from '../types'
import { Corners } from '../components/Ornaments'
import { Icon } from '../components/Icon'

export interface GameProps<T> {
  config: T
  book: Book
  /** registra a tentativa; success = desafio vencido */
  onFinish: (score: number, success: boolean) => void
}

export function ResultBanner({
  success,
  message,
  score,
  onRetry,
  book,
}: {
  success: boolean
  message: string
  score?: number
  onRetry?: () => void
  book: Book
}) {
  return (
    <div
      className="pop relative mt-3 rounded-2xl p-4 text-center"
      style={{
        background: success ? `linear-gradient(160deg, ${book.theme.primary}, ${book.theme.deep})` : 'linear-gradient(160deg,#7a3b2a,#3a1d12)',
        color: '#fff8e6',
        boxShadow: 'inset 0 0 0 1.5px rgba(240,207,122,.6)',
      }}
      role="status"
    >
      <Corners color="#f0cf7a" />
      <Icon name={success ? 'trofeu' : 'recarregar'} size={30} className="mx-auto" />
      <p className="font-display text-lg font-bold">{success ? 'Desafio vencido!' : 'Quase lá…'}</p>
      <p className="mt-1 text-[0.95rem] leading-snug opacity-95">{message}</p>
      {score !== undefined && <p className="mt-1 text-sm opacity-80">Pontuação: {Math.round(score)} / 100</p>}
      {onRetry && (
        <button className="btn mt-3 bg-[#fff8e6] !text-[#3a2412]" onClick={onRetry}>
          <Icon name="recarregar" size={16} /> Jogar de novo
        </button>
      )}
    </div>
  )
}
