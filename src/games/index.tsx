import type { Book, GameConfig } from '../types'
import { BayesGame } from './BayesGame'
import { BudgetGame } from './BudgetGame'
import { ChartPickGame } from './ChartPickGame'
import { DeclutterGame } from './DeclutterGame'
import { KMeansGame } from './KMeansGame'
import { OverfitGame } from './OverfitGame'
import { QuizGame } from './QuizGame'
import { SeparatorGame } from './SeparatorGame'
import { SequenceGame } from './SequenceGame'
import { SortGame } from './SortGame'

/** Escolhe o componente do mini-jogo pelo campo "type" da configuração do capítulo. */
export function GameRenderer({ config, book, onFinish }: { config: GameConfig; book: Book; onFinish: (score: number, success: boolean) => void }) {
  switch (config.type) {
    case 'sequence':
      return <SequenceGame config={config} book={book} onFinish={onFinish} />
    case 'sort':
      return <SortGame config={config} book={book} onFinish={onFinish} />
    case 'quiz':
      return <QuizGame config={config} book={book} onFinish={onFinish} />
    case 'budget':
      return <BudgetGame config={config} book={book} onFinish={onFinish} />
    case 'bayes':
      return <BayesGame config={config} book={book} onFinish={onFinish} />
    case 'separator':
      return <SeparatorGame config={config} book={book} onFinish={onFinish} />
    case 'kmeans':
      return <KMeansGame config={config} book={book} onFinish={onFinish} />
    case 'overfit':
      return <OverfitGame config={config} book={book} onFinish={onFinish} />
    case 'chartpick':
      return <ChartPickGame config={config} book={book} onFinish={onFinish} />
    case 'declutter':
      return <DeclutterGame config={config} book={book} onFinish={onFinish} />
  }
}
