import { useState } from 'react'
import type { Book, BookPage, Chapter } from '../types'
import type { GameRow, ProgressRow } from '../db'
import { BookIcon, Corners, Flourish, Ribbon } from './Ornaments'
import { BottomSheet } from './BottomSheet'
import { CodeBlock } from './CodeBlock'
import { SystemDiagram } from './SystemDiagram'
import { References } from './References'
import { Notes } from './Notes'
import { GameRenderer } from '../games'
import { requestFlip } from './PageFlip'
import { books } from '../data/books'
import { navigate } from '../lib/router'
import { ChapterArt } from './ChapterArt'
import { Icon, type IconName } from './Icon'
import { Footer } from './Footer'

/** Moldura de uma página de pergaminho com rolagem interna. */
export function PageShell({
  children,
  isStatic,
  scrollTop,
  footer,
}: {
  children: React.ReactNode
  isStatic: boolean
  scrollTop?: number
  footer?: string
}) {
  return (
    <div className="paper relative h-full w-full overflow-hidden rounded-[10px] shadow-[inset_0_0_30px_rgba(91,58,30,.25)]">
      <div
        className="no-scrollbar h-full overflow-y-auto overscroll-contain px-4 pb-14 pt-4 sm:px-7"
        data-page-scroll={isStatic ? 'static' : 'live'}
        style={{ touchAction: 'pan-y' }}
        ref={(el) => {
          if (el && isStatic && scrollTop) el.scrollTop = scrollTop
        }}
      >
        {children}
      </div>
      {/* lombada: sombra suave da costura */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-[rgba(91,58,30,.28)] to-transparent" />
      {footer && <div className="pointer-events-none absolute bottom-1 left-0 right-0 text-center font-display text-[10px] italic ink-muted opacity-70">{footer}</div>}
      {!isStatic && (
        <button
          className="absolute bottom-0 right-0 h-12 w-12"
          onClick={() => requestFlip(1)}
          aria-label="Virar a página"
          style={{
            background: 'linear-gradient(135deg, transparent 50%, var(--page-bg-2) 50%, #d9bf8c 62%, rgba(91,58,30,.35) 100%)',
            borderTopLeftRadius: 6,
          }}
        />
      )}
    </div>
  )
}

function ArtBanner({
  book,
  children,
  tall = false,
  art,
}: {
  book: Book
  children?: React.ReactNode
  tall?: boolean
  art?: React.ReactNode
}) {
  return (
    <div className={`relative -mx-1 overflow-hidden rounded-xl gold-rule max-h-[42dvh] ${tall ? 'aspect-[4/3]' : 'aspect-[16/8]'}`}>
      {art ?? <img src={book.cover} alt="" className="h-full w-full object-cover" draggable={false} />}
      <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 45%, ${book.theme.deep}dd)` }} />
      {children}
    </div>
  )
}

export function CoverPage({ book }: { book: Book }) {
  return (
    <div className="flex min-h-full flex-col items-center text-center">
      <Ribbon color={book.theme.ribbon}>
        <span className="inline-flex items-center gap-1.5">
          {book.area}: {book.role} <BookIcon book={book} size={18} color="#3a2412" />
        </span>
      </Ribbon>
      <div className="mt-4 w-full">
        <ArtBanner book={book} tall>
          <div className="absolute bottom-3 left-3 right-3 text-left text-[#fff8e6]">
            <p className="font-display text-lg font-bold leading-tight drop-shadow">{book.tagline}</p>
          </div>
        </ArtBanner>
      </div>
      <p className="mt-5 font-display text-sm uppercase tracking-[0.25em] ink-muted">Livro {book.order} da trilogia</p>
      <h1 className="mt-1 font-display text-3xl font-extrabold leading-tight" style={{ color: book.theme.deep }}>
        {book.classic}
      </h1>
      <p className="mt-1 italic ink-muted">
        inspirado em {book.author} ({book.year})
      </p>
      <Flourish className="mt-3 h-5 w-48" />
      <div className="mt-3 w-full">
        <Ribbon small color="#f3e0b8">
          Analogia: <em>{book.classic}</em>
        </Ribbon>
        <p className="mt-2 text-[0.95rem] leading-snug">{book.analogy}</p>
      </div>
      <p className="mt-4 text-[0.95rem] leading-snug">
        <strong>Foco principal:</strong> {book.focus}
      </p>
      <blockquote className="mt-4 text-sm italic ink-muted">{book.quote}</blockquote>
      <button className="btn btn-primary mt-6 w-full" onClick={() => requestFlip(1)}>
        Abrir o livro <Icon name="avancar" size={18} />
      </button>
      <p className="mt-2 text-xs ink-muted">Deslize o dedo para virar as páginas</p>
      <Footer className="!pb-0" />
    </div>
  )
}

export function TocPage({
  book,
  pages,
  progress,
  games,
  onGo,
}: {
  book: Book
  pages: BookPage[]
  progress?: ProgressRow
  games: GameRow[]
  onGo: (i: number) => void
}) {
  const visited = new Set(progress?.visited ?? [])
  return (
    <div>
      <Ribbon color={book.theme.ribbon}>Sumário</Ribbon>
      <p className="mt-3 text-center text-sm italic ink-muted">Cada capítulo tem a história, o código real, um sistema de produção e um desafio.</p>
      <ol className="mt-4 space-y-2.5">
        {book.chapters.map((c) => {
          const si = pages.findIndex((p) => p.kind === 'story' && p.chapter.id === c.id)
          const read = visited.has(`${c.id}:story`)
          const won = games.find((g) => g.chapterId === c.id)?.completed
          return (
            <li key={c.id}>
              <button onClick={() => onGo(si)} className="card flex w-full items-center gap-3 p-3 text-left active:scale-[.99]">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-lg font-bold text-[#fff8e6]"
                  style={{ background: `linear-gradient(160deg, ${book.theme.primary}, ${book.theme.deep})`, boxShadow: 'inset 0 0 0 1.5px #f0cf7a' }}
                >
                  {c.number}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display font-bold leading-tight">{c.title}</span>
                  <span className="block text-sm ink-muted">{c.topic}</span>
                </span>
                <span className="flex flex-col items-end gap-0.5 text-xs">
                  <span title="Lido" className="ink-muted">{read ? <Icon name="livro" size={15} title="Lido" /> : '·'}</span>
                  <span title="Desafio vencido" style={{ color: book.theme.primary }}>{won ? <Icon name="trofeu" size={15} title="Desafio vencido" /> : ''}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

type Layer = 'code' | 'system' | 'refs' | 'notes' | null

export function StoryPage({ book, chapter, isStatic }: { book: Book; chapter: Chapter; isStatic: boolean }) {
  const [layer, setLayer] = useState<Layer>(null)
  const layers: { id: Exclude<Layer, null>; icon: IconName; label: string }[] = [
    { id: 'code', icon: 'codigo', label: 'Ver Código' },
    { id: 'system', icon: 'mapa', label: 'Exemplo de Sistema' },
    { id: 'refs', icon: 'referencias', label: 'Referências' },
    { id: 'notes', icon: 'pena', label: 'Anotações' },
  ]
  const titles: Record<Exclude<Layer, null>, string> = {
    code: `Por trás do código · ${chapter.code.filename}`,
    system: `Exemplo de sistema · ${chapter.system.title}`,
    refs: 'Citações e referências',
    notes: 'Minhas anotações',
  }
  return (
    <article>
      <ArtBanner book={book} art={<ChapterArt chapterId={chapter.id} title={chapter.title} />}>
        <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between text-[#fff8e6]">
          <span className="font-display text-5xl font-extrabold leading-none drop-shadow">{chapter.number}</span>
          <span className="chip !border-[#f0cf7a]/70 !bg-black/30 !text-[#fff8e6]">{chapter.topic}</span>
        </div>
      </ArtBanner>
      <h2 className="mt-4 text-center font-display text-[1.7rem] font-extrabold leading-tight" style={{ color: 'var(--page-ink)' }}>
        {chapter.title}
      </h2>
      <Flourish className="mx-auto mt-2 h-4 w-40" />
      <blockquote className="mx-auto mt-3 max-w-prose text-center text-[0.92rem] italic ink-muted">
        {chapter.epigraph.text}
        <footer className="mt-1 text-xs not-italic">— {chapter.epigraph.source}</footer>
      </blockquote>

      <div className="reading mt-4" style={{ ['--book-primary' as string]: book.theme.primary }}>
        {chapter.story.map((p, i) => (
          <p key={i} className={i === 0 ? 'drop-cap' : ''}>
            {p}
          </p>
        ))}
      </div>

      <div className="relative mt-5 rounded-2xl p-4" style={{ background: `${book.theme.ribbon}88`, border: `1.5px solid ${book.theme.primary}55` }}>
        <Corners color={book.theme.primary} />
        <p className="font-display text-xs font-bold uppercase tracking-widest" style={{ color: book.theme.deep }}>
          A metáfora
        </p>
        <p className="mt-1 text-[0.98rem] leading-snug text-[#2b2a3a]">{chapter.metaphor}</p>
        <p className="mt-3 font-display text-xs font-bold uppercase tracking-widest" style={{ color: book.theme.deep }}>
          Ideia-chave
        </p>
        <p className="mt-1 text-[0.98rem] font-semibold leading-snug text-[#2b2a3a]">{chapter.keyIdea}</p>
      </div>

      <p className="mt-5 text-center font-display text-sm font-bold uppercase tracking-widest ink-muted">Camadas do capítulo</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {layers.map((l) => (
          <button key={l.id} className="btn btn-ghost !rounded-2xl !py-3 text-sm" onClick={() => !isStatic && setLayer(l.id)}>
            <Icon name={l.icon} size={18} /> {l.label}
          </button>
        ))}
      </div>
      <button className="btn btn-primary mt-3 w-full" onClick={() => requestFlip(1)}>
        <Icon name="dado" size={18} /> Ir para o desafio
      </button>

      {!isStatic && (
        <BottomSheet open={layer !== null} title={layer ? titles[layer] : ''} onClose={() => setLayer(null)}>
          {layer === 'code' && <CodeBlock code={chapter.code} />}
          {layer === 'system' && <SystemDiagram system={chapter.system} book={book} />}
          {layer === 'refs' && <References refs={chapter.references} />}
          {layer === 'notes' && <Notes bookId={book.id} chapterId={chapter.id} />}
        </BottomSheet>
      )}
    </article>
  )
}

export function GamePage({
  book,
  chapter,
  isStatic,
  game,
  onFinish,
}: {
  book: Book
  chapter: Chapter
  isStatic: boolean
  game?: GameRow
  onFinish: (score: number, success: boolean) => void
}) {
  return (
    <section>
      <Ribbon color={book.theme.ribbon}>Desafio do Capítulo {chapter.number}</Ribbon>
      <h2 className="mt-3 text-center font-display text-2xl font-extrabold leading-tight">{chapter.game.title}</h2>
      {game?.completed && (
        <p className="mt-1 text-center text-sm font-semibold" style={{ color: book.theme.primary }}>
          <Icon name="trofeu" size={15} className="-mt-0.5 mr-1" />Vencido · melhor pontuação {Math.round(game.bestScore)}
        </p>
      )}
      <p className="mt-2 text-center text-[0.95rem] leading-snug ink-muted">{chapter.game.prompt}</p>
      <div className="mt-4">
        {isStatic ? (
          <div className="card p-6 text-center text-sm ink-muted">{chapter.game.title}</div>
        ) : (
          <GameRenderer config={chapter.game} book={book} onFinish={onFinish} />
        )}
      </div>
    </section>
  )
}

export function EndPage({ book, games }: { book: Book; games: GameRow[] }) {
  const won = book.chapters.filter((c) => games.find((g) => g.chapterId === c.id)?.completed).length
  const next = books.find((b) => b.order === book.order + 1)
  return (
    <div className="flex min-h-full flex-col items-center text-center">
      <Ribbon color={book.theme.ribbon}>Fim da jornada</Ribbon>
      <div className="mt-4 w-full">
        <div className="relative -mx-1 aspect-[16/9] overflow-hidden rounded-xl gold-rule">
          <img src={book.art} alt="" className="h-full w-full object-cover" draggable={false} />
        </div>
      </div>
      <h2 className="mt-4 font-display text-2xl font-extrabold">Você concluiu {book.classic}!</h2>
      <p className="mt-2 text-[0.98rem]">
        Desafios vencidos: <strong>{won}</strong> de {book.chapters.length}.
      </p>
      <Flourish className="mt-3 h-5 w-48" />
      <blockquote className="mt-3 text-sm italic ink-muted">{book.quote}</blockquote>
      <div className="mt-5 grid w-full gap-2">
        <button className="btn btn-primary" onClick={() => navigate({ name: 'diary' })}>
          <Icon name="pergaminho" size={18} /> Abrir o Diário de Bordo
        </button>
        {next && (
          <button className="btn btn-ghost" onClick={() => navigate({ name: 'book', bookId: next.id })}>
            Seguir para {next.classic} <Icon name="avancar" size={16} />
          </button>
        )}
        <button className="btn btn-ghost" onClick={() => navigate({ name: 'shelf' })}>
          Voltar à estante
        </button>
      </div>
      <Footer className="mt-2" />
    </div>
  )
}
