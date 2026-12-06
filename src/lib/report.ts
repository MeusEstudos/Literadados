import type { Book } from '../types'
import type { GameRow, ProgressRow } from '../db'
import { books, pagesByBook } from '../data/books'

/** Gerador do "Diário de Bordo": consolida leitura, desafios, conceitos e próximos passos. */

export interface BookReport {
  book: Book
  pagesRead: number
  pagesTotal: number
  readPct: number
  gamesWon: number
  gamesTotal: number
  avgScore: number
  lastPageTitle: string | null
  chaptersRead: { number: number; title: string; metaphor: string; mastered: boolean; concepts: string[] }[]
}

export interface Report {
  generatedAt: Date
  readerName: string
  overallPct: number
  gamesWon: number
  gamesTotal: number
  books: BookReport[]
  mastered: string[]
  inProgress: string[]
  metaphors: string[]
  recommendations: string[]
  title: string
}

const RANKS = [
  { min: 0, title: 'Grumete curioso' },
  { min: 15, title: 'Marinheiro do Nautilus' },
  { min: 35, title: 'Exploradora do País das Maravilhas' },
  { min: 60, title: 'Navegadora entre asteroides' },
  { min: 85, title: 'Guardiã dos Pilares de Dados' },
]

export function buildReport(progress: ProgressRow[], games: GameRow[], readerName = ''): Report {
  const bookReports: BookReport[] = books.map((book) => {
    const pages = pagesByBook[book.id]
    const prog = progress.find((p) => p.bookId === book.id)
    const visited = new Set(prog?.visited ?? [])
    const pagesRead = pages.filter((p) => visited.has(p.id)).length
    const g = games.filter((x) => x.bookId === book.id)
    const won = g.filter((x) => x.completed)
    return {
      book,
      pagesRead,
      pagesTotal: pages.length,
      readPct: Math.round((pagesRead / pages.length) * 100),
      gamesWon: won.length,
      gamesTotal: book.chapters.length,
      avgScore: won.length ? Math.round(won.reduce((s, x) => s + x.bestScore, 0) / won.length) : 0,
      lastPageTitle: prog ? (pages[prog.lastPage]?.title ?? null) : null,
      chaptersRead: book.chapters
        .filter((c) => visited.has(`${c.id}:story`))
        .map((c) => ({
          number: c.number,
          title: c.title,
          metaphor: c.metaphor,
          concepts: c.concepts,
          mastered: !!g.find((x) => x.chapterId === c.id)?.completed,
        })),
    }
  })

  const totalPages = bookReports.reduce((s, b) => s + b.pagesTotal, 0)
  const readPages = bookReports.reduce((s, b) => s + b.pagesRead, 0)
  const overallPct = Math.round((readPages / totalPages) * 100)
  const gamesWon = bookReports.reduce((s, b) => s + b.gamesWon, 0)
  const gamesTotal = bookReports.reduce((s, b) => s + b.gamesTotal, 0)

  const mastered = bookReports.flatMap((b) => b.chaptersRead.filter((c) => c.mastered).flatMap((c) => c.concepts))
  const inProgress = bookReports.flatMap((b) => b.chaptersRead.filter((c) => !c.mastered).flatMap((c) => c.concepts))
  const metaphors = bookReports.flatMap((b) => b.chaptersRead.map((c) => c.metaphor))

  const recommendations: string[] = []
  for (const b of bookReports) {
    const pendingGame = b.book.chapters.find(
      (c) => b.chaptersRead.some((r) => r.number === c.number) && !games.find((g) => g.chapterId === c.id && g.completed),
    )
    if (pendingGame)
      recommendations.push(
        `Volte ao desafio “${pendingGame.game.title}” (${b.book.classic}, cap. ${pendingGame.number}) para consolidar ${pendingGame.topic}.`,
      )
  }
  const nextBook = bookReports.find((b) => b.readPct < 100)
  if (nextBook) {
    const nextChapter = nextBook.book.chapters.find((c) => !nextBook.chaptersRead.some((r) => r.number === c.number))
    if (nextChapter)
      recommendations.push(
        `Próxima leitura: ${nextBook.book.classic}, capítulo ${nextChapter.number} — “${nextChapter.title}” (${nextChapter.topic}).`,
      )
  }
  const eng = bookReports[0]
  const cie = bookReports[1]
  const ana = bookReports[2]
  if (eng.gamesWon >= 3)
    recommendations.push('Pratique: monte um pipeline real com Python + Airflow + dbt sobre uma base de dados aberta (ex.: dados de saúde pública), como no seu roteiro de estudos.')
  if (cie.gamesWon >= 3)
    recommendations.push('Pratique: treine um modelo com validação cruzada no scikit-learn e documente a EDA num notebook.')
  if (ana.gamesWon >= 3)
    recommendations.push('Pratique: refaça um dashboard do seu trabalho aplicando os princípios de Knaflic e Few, com títulos que contam a conclusão.')
  if (gamesWon === gamesTotal)
    recommendations.push('Trilogia completa! Siga para o Capstone do seu planejamento: Terraform + Kafka + PySpark + dbt + CI/CD até o dashboard final.')
  if (!recommendations.length) recommendations.push('Comece pelo Livro 1, Vinte Mil Léguas Submarinas: o Nautilus te espera no cais.')

  const score = overallPct * 0.5 + (gamesWon / gamesTotal) * 100 * 0.5
  const title = [...RANKS].reverse().find((r) => score >= r.min)!.title

  return {
    generatedAt: new Date(),
    readerName,
    overallPct,
    gamesWon,
    gamesTotal,
    books: bookReports,
    mastered: [...new Set(mastered)],
    inProgress: [...new Set(inProgress)],
    metaphors,
    recommendations,
    title,
  }
}

export function reportToMarkdown(r: Report): string {
  const who = r.readerName ? ` de ${r.readerName}` : ''
  const lines: string[] = [
    `# Diário de Bordo${who} — Literadados`,
    '',
    `_Gerado em ${r.generatedAt.toLocaleString('pt-BR')}_`,
    '',
    `**Patente:** ${r.title}  `,
    `**Leitura total:** ${r.overallPct}%  `,
    `**Desafios vencidos:** ${r.gamesWon} de ${r.gamesTotal}`,
    '',
    '## Até onde você leu',
    '',
    '| Livro | Leitura | Desafios | Média | Última página |',
    '|---|---|---|---|---|',
    ...r.books.map(
      (b) =>
        `| ${b.book.classic} (${b.book.area}) | ${b.readPct}% (${b.pagesRead}/${b.pagesTotal}) | ${b.gamesWon}/${b.gamesTotal} | ${b.avgScore || '—'} | ${b.lastPageTitle ?? '—'} |`,
    ),
    '',
    '## Conceitos técnicos dominados',
    '',
    ...(r.mastered.length ? r.mastered.map((c) => `- [x] ${c}`) : ['- Ainda nenhum: vença os desafios dos capítulos para dominar os conceitos.']),
    '',
  ]
  if (r.inProgress.length) lines.push('## Conceitos em consolidação', '', ...r.inProgress.map((c) => `- [ ] ${c}`), '')
  lines.push(
    '## Metáforas aprendidas',
    '',
    ...(r.metaphors.length ? r.metaphors.map((m) => `- ${m}`) : ['- Abra um livro para colecionar metáforas.']),
    '',
    '## Recomendações de próximos passos',
    '',
    ...r.recommendations.map((x, i) => `${i + 1}. ${x}`),
    '',
    '---',
    '',
    '> “A Engenharia constrói o submarino blindado para atravessar o desconhecido; a Ciência é a mente curiosa que mergulha em cada mistério; e a Análise é o Pequeno Príncipe, onde o essencial é invisível aos olhos.”',
    '',
  )
  return lines.join('\n')
}

// ---------- Exportação como imagem (canvas) ----------
function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const words = text.split(' ')
  const out: string[] = []
  let line = ''
  for (const w of words) {
    const test = line ? `${line} ${w}` : w
    if (ctx.measureText(test).width > maxW && line) {
      out.push(line)
      line = w
    } else line = test
  }
  if (line) out.push(line)
  return out
}

export async function reportToPng(r: Report): Promise<Blob> {
  await document.fonts?.ready
  const W = 1080
  const pad = 70
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')!
  // 1º passe: mede altura
  const blocks: { font: string; color: string; text: string; gap: number; indent?: number }[] = []
  const add = (font: string, color: string, text: string, gap = 10, indent = 0) => blocks.push({ font, color, text, gap, indent })
  add('800 54px "Playfair Display", serif', '#24233a', `Diário de Bordo${r.readerName ? ` de ${r.readerName}` : ''}`, 6)
  add('italic 26px Lora, serif', '#6b5a45', `Literadados · ${r.generatedAt.toLocaleDateString('pt-BR')} · ${r.title}`, 30)
  add('700 34px "Playfair Display", serif', '#5b3a1e', `Leitura total ${r.overallPct}% · Desafios ${r.gamesWon}/${r.gamesTotal}`, 26)
  for (const b of r.books) add('600 27px Lora, serif', b.book.theme.primary, `${b.book.classic}: ${b.readPct}% lido · ${b.gamesWon}/${b.gamesTotal} desafios`, 8)
  add('700 32px "Playfair Display", serif', '#5b3a1e', 'Conceitos dominados', 10)
  ;(r.mastered.length ? r.mastered.slice(0, 14) : ['Vença desafios para dominar conceitos.']).forEach((c) => add('25px Lora, serif', '#2b2a3a', `• ${c}`, 4, 10))
  add('700 32px "Playfair Display", serif', '#5b3a1e', 'Próximos passos', 10)
  r.recommendations.slice(0, 4).forEach((c, i) => add('25px Lora, serif', '#2b2a3a', `${i + 1}. ${c}`, 6, 10))

  let H = pad + 40
  const laid: { font: string; color: string; lines: string[]; gap: number; indent: number; lh: number }[] = []
  for (const b of blocks) {
    ctx.font = b.font
    const size = Number(/(\d+)px/.exec(b.font)?.[1] ?? 24)
    const lines = wrap(ctx, b.text, W - pad * 2 - (b.indent ?? 0))
    const lh = size * 1.35
    laid.push({ font: b.font, color: b.color, lines, gap: b.gap + 8, indent: b.indent ?? 0, lh })
    H += lines.length * lh + b.gap + 8
  }
  H += pad + 30
  canvas.width = W
  canvas.height = H

  // fundo: couro + pergaminho + filete dourado
  ctx.fillStyle = '#5b3a1e'
  ctx.fillRect(0, 0, W, H)
  const g = ctx.createLinearGradient(0, 0, 0, H)
  g.addColorStop(0, '#f8eed8')
  g.addColorStop(1, '#efdcb6')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.roundRect(22, 22, W - 44, H - 44, 18)
  ctx.fill()
  ctx.strokeStyle = '#c8913e'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.roundRect(36, 36, W - 72, H - 72, 12)
  ctx.stroke()

  let y = pad + 40
  for (const b of laid) {
    ctx.font = b.font
    ctx.fillStyle = b.color
    for (const line of b.lines) {
      y += b.lh
      ctx.fillText(line, pad + b.indent, y - b.lh * 0.25)
    }
    y += b.gap
  }
  return new Promise((res) => canvas.toBlob((blob) => res(blob!), 'image/png'))
}

export function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}
