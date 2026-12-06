import { books, pagesByBook } from '../data/books'
import { useAllGames, useAllProgress } from '../lib/hooks'
import { navigate } from '../lib/router'
import { BookIcon, Corners, Flourish, Ribbon } from './Ornaments'
import { BottomNav } from './BottomNav'
import { Icon, type IconName } from './Icon'
import { Footer } from './Footer'

/** Estante: o livro aberto com os três pilares, como na imagem de referência. */
export function Shelf({ installPrompt, onInstall }: { installPrompt: boolean; onInstall: () => void }) {
  const progress = useAllProgress()
  const games = useAllGames()

  return (
    <div className="min-h-dvh pb-24">
      <header className="safe-top px-4 pt-5 text-center">
        <p className="font-display text-xs font-bold uppercase tracking-[0.35em] text-[#8a5a2b]">Literadados</p>
        <h1 className="mx-auto mt-1 max-w-3xl font-display text-[2rem] font-extrabold leading-[1.05] sm:text-5xl" style={{ color: 'var(--page-ink)' }}>
          Os Pilares de Dados: Uma Jornada Literária
        </h1>
        <Flourish className="mx-auto mt-3 h-5 w-56" />
        <p className="mx-auto mt-2 max-w-xl text-[0.98rem] italic ink-muted">
          Uma trilogia interativa sobre Engenharia, Ciência e Análise de Dados, contada pelos grandes clássicos.
        </p>
        <button
          onClick={() => navigate({ name: 'settings' })}
          className="card mx-auto mt-4 flex max-w-xl items-start gap-3 p-3 text-left"
          aria-label="Onde seus dados ficam salvos: saiba mais em Ajustes"
        >
          <Icon name="cadeado" size={26} className="mt-0.5 text-[#8a5a2b]" />
          <span className="text-[0.88rem] leading-snug">
            <strong className="font-display">Onde ficam seus dados:</strong> progresso, desafios, anotações e preferências ficam salvos{' '}
            <strong>só neste aparelho</strong>, no banco IndexedDB “literadados” do navegador. Nada é enviado para servidores. Limpar os dados do
            navegador apaga o progresso. <span className="underline">Saiba mais</span>
          </span>
        </button>
      </header>

      {/* livro aberto */}
      <div className="mx-auto mt-5 max-w-6xl px-2">
        <div className="leather rounded-[22px] p-2 sm:p-3">
          <div className="no-scrollbar flex snap-x snap-mandatory gap-2 overflow-x-auto sm:gap-3 lg:grid lg:grid-cols-3 lg:overflow-visible">
            {books.map((book) => {
              const pages = pagesByBook[book.id]
              const prog = progress.find((p) => p.bookId === book.id)
              const visited = new Set(prog?.visited ?? [])
              const pct = Math.round((pages.filter((p) => visited.has(p.id)).length / pages.length) * 100)
              const won = games.filter((g) => g.bookId === book.id && g.completed).length
              return (
                <article key={book.id} className="paper relative flex w-[86vw] max-w-[420px] shrink-0 snap-center flex-col rounded-xl p-3 sm:w-[60vw] lg:w-auto lg:max-w-none">
                  <Corners />
                  <Ribbon color={book.theme.ribbon} className="mt-1">
                    <span className="inline-flex items-center gap-1.5">
                      {book.area}: {book.role} <BookIcon book={book} size={17} color="#3a2412" />
                    </span>
                  </Ribbon>
                  <button
                    className="relative mt-3 overflow-hidden rounded-xl gold-rule"
                    onClick={() => navigate({ name: 'book', bookId: book.id })}
                    aria-label={`Abrir ${book.classic}`}
                  >
                    <img src={book.cover} alt={`Ilustração de ${book.classic}`} className="aspect-[4/3] w-full object-cover" draggable={false} />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 40%, ${book.theme.deep}ee)` }} />
                    <div className="absolute bottom-2 left-3 right-3 text-left text-[#fff8e6]">
                      <p className="font-display text-[1.05rem] font-bold leading-tight drop-shadow">{book.tagline}</p>
                    </div>
                  </button>
                  <div className="mt-4">
                    <Ribbon small color="#f3e0b8">
                      Analogia: <em>{book.classic}</em>
                    </Ribbon>
                    <p className="mt-2 text-center text-[0.9rem] leading-snug">{book.analogy}</p>
                  </div>
                  <p className="mt-3 text-center text-[0.88rem] leading-snug ink-muted">
                    <strong className="text-[var(--page-ink)]">Foco principal:</strong> {book.focus}
                  </p>
                  <div className="mt-auto pt-4">
                    <div className="flex justify-between text-xs ink-muted">
                      <span>{pct}% lido</span>
                      <span>
                        <Icon name="trofeu" size={13} className="-mt-0.5" /> {won}/{book.chapters.length} desafios
                      </span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-black/10">
                      <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: book.theme.primary }} />
                    </div>
                    <button
                      className="btn btn-primary mt-3 w-full"
                      style={{ ['--book-primary' as string]: book.theme.primary, ['--book-deep' as string]: book.theme.deep }}
                      onClick={() => navigate({ name: 'book', bookId: book.id })}
                    >
                      {pct > 0 ? `Continuar a leitura` : 'Abrir o livro'} <Icon name="avancar" size={18} />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
        <p className="mt-2 text-center text-xs ink-muted lg:hidden">Deslize para o lado para ver os três livros</p>
      </div>

      <section className="mx-auto mt-6 max-w-3xl px-4">
        <div className="card relative p-5 text-center">
          <Corners />
          <p className="font-display text-sm font-bold uppercase tracking-widest text-[#8a5a2b]">A expedição</p>
          <p className="mt-2 text-[1rem] italic leading-relaxed">
            “A Engenharia constrói o submarino blindado para atravessar o desconhecido; a Ciência é a mente curiosa que mergulha em cada mistério
            para entender como ele funciona; e a Análise é o Pequeno Príncipe, onde o essencial é invisível aos olhos, buscando o significado e o
            contexto por trás dos números.”
          </p>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {[
            ['livro', 'Leia', 'Capítulos curtos com metáforas dos clássicos.'],
            ['codigo', 'Programe', 'Código real em Python, SQL, PySpark e DAX.'],
            ['dado', 'Jogue', '15 desafios para fixar cada conceito.'],
          ].map(([i, t, d]) => (
            <div key={t} className="card p-3 text-center">
              <Icon name={i as IconName} size={28} className="text-[#8a5a2b]" />
              <div className="font-display font-bold">{t}</div>
              <div className="text-sm ink-muted">{d}</div>
            </div>
          ))}
        </div>
        {installPrompt && (
          <button className="btn btn-primary mt-4 w-full" onClick={onInstall}>
            <Icon name="celular" size={18} /> Instalar o Literadados no celular
          </button>
        )}
        <p className="mt-4 text-center text-xs ink-muted">Funciona offline · dados salvos só neste aparelho (IndexedDB do navegador)</p>
      </section>
      <Footer className="mt-4" />
      <BottomNav active="shelf" />
    </div>
  )
}
