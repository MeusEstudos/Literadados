import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import type { Book } from '../types'
import { db, markVisited, recordGame, savePrefs } from '../db'
import { pagesByBook } from '../data/books'
import { navigate } from '../lib/router'
import { usePrefs } from '../lib/hooks'
import { PageFlip, requestFlip } from './PageFlip'
import { CoverPage, EndPage, GamePage, PageShell, StoryPage, TocPage } from './Pages'
import { BookIcon, Flourish, Ribbon } from './Ornaments'
import { BottomSheet } from './BottomSheet'
import { Icon } from './Icon'
import { Footer } from './Footer'

export function Reader({ book, initialPage }: { book: Book; initialPage?: number }) {
  const pages = pagesByBook[book.id]
  const [index, setIndex] = useState<number | null>(null)
  const [menu, setMenu] = useState(false)
  const progress = useLiveQuery(() => db.progress.get(book.id), [book.id])
  const games = useLiveQuery(() => db.games.where('bookId').equals(book.id).toArray(), [book.id]) ?? []
  const prefs = usePrefs()

  // retoma de onde parou
  useEffect(() => {
    let alive = true
    db.progress.get(book.id).then((row) => {
      if (!alive) return
      const start = initialPage ?? row?.lastPage ?? 0
      setIndex(Math.min(pages.length - 1, Math.max(0, start)))
    })
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [book.id])

  useEffect(() => {
    if (index === null) return
    void markVisited(book.id, pages[index].id, index)
    history.replaceState(null, '', `#/livro/${book.id}/${index}`)
  }, [index, book.id, pages])

  const onFinish = useCallback(
    (chapterId: string) => (score: number, success: boolean) => void recordGame(book.id, chapterId, score, success),
    [book.id],
  )

  const visited = new Set(progress?.visited ?? [])
  const pct = Math.round((pages.filter((p) => visited.has(p.id)).length / pages.length) * 100)
  const current = index !== null ? pages[index] : null
  const currentChapter = current && (current.kind === 'story' || current.kind === 'game') ? current.chapter : null

  const renderPage = useCallback(
    (i: number, isStatic: boolean, scrollTop?: number) => {
      const page = pages[i]
      if (!page) return null
      let body: React.ReactNode = null
      switch (page.kind) {
        case 'cover':
          body = <CoverPage book={book} />
          break
        case 'toc':
          body = <TocPage book={book} pages={pages} progress={progress} games={games} onGo={(t) => setIndex(t)} />
          break
        case 'story':
          body = <StoryPage book={book} chapter={page.chapter} isStatic={isStatic} />
          break
        case 'game':
          body = (
            <GamePage
              book={book}
              chapter={page.chapter}
              isStatic={isStatic}
              game={games.find((g) => g.chapterId === page.chapter.id)}
              onFinish={onFinish(page.chapter.id)}
            />
          )
          break
        case 'end':
          body = <EndPage book={book} games={games} />
      }
      return (
        <PageShell isStatic={isStatic} scrollTop={scrollTop} footer={`${i + 1}`}>
          {body}
        </PageShell>
      )
    },
    [pages, book, progress, games, onFinish],
  )

  const themeVars = useMemo(
    () =>
      ({
        '--book-primary': book.theme.primary,
        '--book-deep': book.theme.deep,
        '--book-accent': book.theme.accent,
      }) as React.CSSProperties,
    [book],
  )

  return (
    <div className="flex h-dvh flex-col overflow-hidden" style={themeVars}>
      {/* topo */}
      <header className="safe-top flex items-center gap-2 px-3 pb-1">
        <button className="btn btn-ghost !min-h-10 !px-3 text-sm" onClick={() => navigate({ name: 'shelf' })} aria-label="Voltar à estante">
          <Icon name="voltar" size={16} /> Estante
        </button>
        <div className="min-w-0 flex-1 text-center">
          <div className="truncate font-display text-sm font-bold leading-tight">{book.classic}</div>
          <div className="truncate text-[11px] ink-muted">{current?.title}</div>
        </div>
        <span className="chip" title="Progresso de leitura">
          <BookIcon book={book} size={14} /> {pct}%
        </span>
      </header>

      {/* livro */}
      <main className="relative min-h-0 flex-1 px-2 pb-1 sm:px-4">
        <div className="leather mx-auto flex h-full max-w-[1100px] gap-0 rounded-2xl p-2 sm:p-3">
          {/* página esquerda (telas largas): ilustração e contexto do capítulo */}
          <aside className="paper relative hidden w-1/2 overflow-y-auto rounded-l-[10px] rounded-r-sm lg:block">
            <div className="flex min-h-full flex-col p-6">
              <Ribbon color={book.theme.ribbon}>
                {book.area}: {book.role}
              </Ribbon>
              <div className="relative mt-5 overflow-hidden rounded-xl gold-rule">
                <img src={book.cover} alt="" className="aspect-[4/3] w-full object-cover" />
              </div>
              <div className="mt-5 text-center">
                {currentChapter ? (
                  <>
                    <p className="font-display text-xs uppercase tracking-[0.25em] ink-muted">Capítulo {currentChapter.number}</p>
                    <p className="font-display text-xl font-bold">{currentChapter.title}</p>
                    <Flourish className="mx-auto mt-2 h-4 w-40" />
                    <p className="mt-2 text-sm italic ink-muted">{currentChapter.metaphor}</p>
                  </>
                ) : (
                  <>
                    <p className="font-display text-xl font-bold">{book.classic}</p>
                    <p className="mt-2 text-sm italic ink-muted">{book.analogy}</p>
                  </>
                )}
              </div>
              <div className="mt-auto">
                <div className="h-2 overflow-hidden rounded-full bg-black/10">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, background: book.theme.primary }} />
                </div>
                <p className="mt-1 text-center text-xs ink-muted">{pct}% lido</p>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[rgba(91,58,30,.3)] to-transparent" />
          </aside>
          <div className="relative min-w-0 flex-1 lg:rounded-r-[10px]">
            {index !== null && (
              <PageFlip index={index} count={pages.length} onChange={setIndex} renderPage={renderPage} pageKey={(i) => pages[i]?.id ?? String(i)} />
            )}
          </div>
        </div>
      </main>

      {/* barra do polegar */}
      <nav className="safe-bottom mx-auto flex w-full max-w-[1100px] items-center gap-2 px-3 pt-1" aria-label="Navegação do livro">
        <button className="btn btn-ghost !min-h-12 !w-12 !px-0 text-lg" onClick={() => requestFlip(-1)} disabled={!index} aria-label="Página anterior">
          <Icon name="anterior" size={22} />
        </button>
        <button className="btn btn-ghost flex-1 !min-h-12 text-sm" onClick={() => setMenu(true)}>
          <Icon name="menu" size={18} /> {index !== null ? `${index + 1} / ${pages.length}` : '…'}
        </button>
        <button className="btn btn-ghost !min-h-12 !px-3 text-sm" onClick={() => navigate({ name: 'diary' })} aria-label="Diário de Bordo">
          <Icon name="pergaminho" size={20} />
        </button>
        <button
          className="btn btn-primary !min-h-12 !w-12 !px-0 text-lg"
          onClick={() => requestFlip(1)}
          disabled={index === null || index >= pages.length - 1}
          aria-label="Próxima página"
        >
          <Icon name="proxima" size={22} />
        </button>
      </nav>

      <BottomSheet open={menu} title="Menu do leitor" onClose={() => setMenu(false)}>
        <div className="space-y-4">
          <div>
            <p className="mb-2 font-display text-sm font-bold uppercase tracking-wide ink-muted">Ir para</p>
            <ol className="space-y-1">
              {pages.map((p, i) => (
                <li key={p.id}>
                  <button
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm"
                    style={{ background: i === index ? `${book.theme.primary}22` : undefined }}
                    onClick={() => {
                      setIndex(i)
                      setMenu(false)
                    }}
                  >
                    <span className="w-6 text-right font-mono text-xs ink-muted">{i + 1}</span>
                    <span className="flex-1">{p.title}</span>
                    {visited.has(p.id) && <Icon name="check" size={15} title="visitada" />}
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="mb-2 font-display text-sm font-bold uppercase tracking-wide ink-muted">Leitura</p>
            <div className="grid grid-cols-3 gap-2">
              {(['dia', 'sepia', 'noite'] as const).map((t) => (
                <button key={t} className={`btn ${prefs.theme === t ? 'btn-primary' : 'btn-ghost'} text-sm`} onClick={() => savePrefs({ theme: t })}>
                  <Icon name={t === 'dia' ? 'sol' : t === 'sepia' ? 'sepia' : 'lua'} size={16} /> {t === 'dia' ? 'Dia' : t === 'sepia' ? 'Sépia' : 'Noite'}
                </button>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-3">
              <button className="btn btn-ghost !w-12 !px-0" onClick={() => savePrefs({ fontScale: Math.max(0.85, +(prefs.fontScale - 0.1).toFixed(2)) })} aria-label="Diminuir fonte">
                A−
              </button>
              <div className="flex-1 text-center text-sm">Tamanho do texto: {Math.round(prefs.fontScale * 100)}%</div>
              <button className="btn btn-ghost !w-12 !px-0" onClick={() => savePrefs({ fontScale: Math.min(1.5, +(prefs.fontScale + 0.1).toFixed(2)) })} aria-label="Aumentar fonte">
                A+
              </button>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button className="btn btn-ghost text-sm" onClick={() => savePrefs({ sound: !prefs.sound })}>
                <Icon name={prefs.sound ? 'somLigado' : 'somDesligado'} size={16} /> {prefs.sound ? 'Som ligado' : 'Som desligado'}
              </button>
              <button className="btn btn-ghost text-sm" onClick={() => savePrefs({ haptics: !prefs.haptics })}>
                <Icon name={prefs.haptics ? 'vibrar' : 'semVibrar'} size={16} /> {prefs.haptics ? 'Vibração ligada' : 'Vibração desligada'}
              </button>
            </div>
          </div>
          <button className="btn btn-primary w-full" onClick={() => navigate({ name: 'diary' })}>
            <Icon name="pergaminho" size={18} /> Diário de Bordo (relatório de aprendizado)
          </button>
          <Footer className="!px-0" />
        </div>
      </BottomSheet>
    </div>
  )
}
