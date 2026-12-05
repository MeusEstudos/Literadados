// Tipos centrais do Literadados: livros, capítulos, camadas e mini-jogos.

export type BookId = 'engenharia' | 'ciencia' | 'analise'

export interface BookTheme {
  /** cor principal (faixas, botões) */
  primary: string
  /** tom profundo (fundos de ilustração, títulos) */
  deep: string
  /** cor de destaque (brilhos, acertos) */
  accent: string
  /** brilho/luz da ilustração */
  glow: string
  /** cor da faixa (ribbon) do cabeçalho */
  ribbon: string
}

export interface Reference {
  title: string
  author?: string
  /** drive = arquivo da pasta "Engenharia, ciência e análise de dados" */
  kind: 'drive' | 'livro' | 'doc' | 'artigo'
  note?: string
  url?: string
}

export interface CodeLayer {
  language: 'python' | 'sql' | 'yaml' | 'bash' | 'dax'
  filename: string
  label: string
  source: string
  explanation: string
}

export interface DiagramNode {
  id: string
  label: string
  icon: string
  /** posição em % (0–100) dentro do diagrama */
  x: number
  y: number
  detail: string
}

export interface SystemLayer {
  title: string
  context: string
  nodes: DiagramNode[]
  edges: [string, string][]
  caseStudy: string
}

// ---------- Mini-jogos ----------

export interface SequenceGame {
  type: 'sequence'
  title: string
  prompt: string
  steps: string[]
  decoys: string[]
  success: string
}

export interface SortGame {
  type: 'sort'
  title: string
  prompt: string
  buckets: { id: string; label: string; icon: string }[]
  items: { label: string; bucket: string; why: string }[]
  success: string
}

export interface QuizGame {
  type: 'quiz'
  title: string
  prompt: string
  questions: { q: string; options: string[]; answer: number; why: string }[]
  success: string
}

export interface BudgetGame {
  type: 'budget'
  title: string
  prompt: string
  slaMs: number
  stages: { name: string; options: { label: string; ms: number; durable?: boolean; note: string }[] }[]
  success: string
}

export interface BayesGame {
  type: 'bayes'
  title: string
  prompt: string
  scenario: string
  prior: number
  sensitivity: number
  falsePositive: number
  success: string
}

export interface SeparatorGame {
  type: 'separator'
  title: string
  prompt: string
  target: number
  success: string
}

export interface KMeansGame {
  type: 'kmeans'
  title: string
  prompt: string
  trueK: number
  success: string
}

export interface OverfitGame {
  type: 'overfit'
  title: string
  prompt: string
  seconds: number
  success: string
}

export type ChartKind = 'linha' | 'barras' | 'pizza' | 'dispersao' | 'barras-empilhadas' | 'mapa-calor'

export interface ChartPickGame {
  type: 'chartpick'
  title: string
  prompt: string
  questions: { q: string; options: ChartKind[]; answer: ChartKind; why: string }[]
  success: string
}

export interface DeclutterGame {
  type: 'declutter'
  title: string
  prompt: string
  question: string
  items: { id: string; label: string; clutter: boolean; why: string }[]
  success: string
}

export type GameConfig =
  | SequenceGame
  | SortGame
  | QuizGame
  | BudgetGame
  | BayesGame
  | SeparatorGame
  | KMeansGame
  | OverfitGame
  | ChartPickGame
  | DeclutterGame

export interface Chapter {
  id: string
  number: number
  title: string
  topic: string
  /** a metáfora central em uma linha: "Nautilus = ..." */
  metaphor: string
  epigraph: { text: string; source: string }
  story: string[]
  keyIdea: string
  concepts: string[]
  code: CodeLayer
  system: SystemLayer
  game: GameConfig
  references: Reference[]
}

export interface Book {
  id: BookId
  order: number
  area: string
  role: string
  classic: string
  author: string
  year: number
  tagline: string
  analogy: string
  focus: string
  quote: string
  icon: 'gear' | 'flask' | 'chart'
  cover: string
  art: string
  theme: BookTheme
  chapters: Chapter[]
}

export type PageKind =
  | { kind: 'cover' }
  | { kind: 'toc' }
  | { kind: 'story'; chapter: Chapter }
  | { kind: 'game'; chapter: Chapter }
  | { kind: 'end' }

export type BookPage = PageKind & { id: string; title: string }
