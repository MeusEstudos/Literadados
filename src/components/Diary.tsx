import { useMemo, useState } from 'react'
import { buildReport, download, reportToMarkdown, reportToPng } from '../lib/report'
import { useAllGames, useAllProgress, usePrefs } from '../lib/hooks'
import { navigate } from '../lib/router'
import { Corners, Flourish, Ribbon } from './Ornaments'
import { DataInfo } from './DataInfo'
import { tapSound } from '../lib/feedback'
import { Icon } from './Icon'
import { Footer } from './Footer'

/** Diário de Bordo: relatório de progresso com exportação em .md, imagem, PDF (impressão) e compartilhamento. */
export function Diary() {
  const progress = useAllProgress()
  const games = useAllGames()
  const prefs = usePrefs()
  const report = useMemo(() => buildReport(progress, games, prefs.readerName), [progress, games, prefs.readerName])
  const [msg, setMsg] = useState('')
  const stamp = new Date().toISOString().slice(0, 10)

  function flash(t: string) {
    setMsg(t)
    setTimeout(() => setMsg(''), 2200)
  }

  async function share() {
    tapSound()
    const md = reportToMarkdown(report)
    try {
      const png = await reportToPng(report)
      const file = new File([png], `diario-de-bordo-${stamp}.png`, { type: 'image/png' })
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ title: 'Meu Diário de Bordo — Literadados', text: md.slice(0, 500), files: [file] })
        return
      }
      if (navigator.share) {
        await navigator.share({ title: 'Meu Diário de Bordo — Literadados', text: md })
        return
      }
      await navigator.clipboard.writeText(md)
      flash('Resumo copiado para a área de transferência!')
    } catch {
      /* compartilhamento cancelado */
    }
  }

  return (
    <div className="mx-auto min-h-dvh max-w-3xl px-3 pb-28 safe-top-lg">
      <div className="no-print mb-3 flex items-center justify-between">
        <button className="btn btn-ghost !min-h-10 text-sm" onClick={() => history.length > 1 ? history.back() : navigate({ name: 'shelf' })}>
          <Icon name="voltar" size={16} /> Voltar
        </button>
        <span className="font-display font-bold">Diário de Bordo</span>
        <span className="w-20" />
      </div>

      <div className="leather print-area rounded-2xl p-2.5">
        <div className="paper relative rounded-xl p-5 sm:p-8">
          <Corners />
          <Ribbon>Diário de Bordo · Relatório de Aprendizado</Ribbon>
          <p className="mt-3 text-center text-sm italic ink-muted">
            {report.readerName ? `Tripulante: ${report.readerName} · ` : ''}
            {report.generatedAt.toLocaleString('pt-BR')}
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="card p-3">
              <div className="font-display text-3xl font-extrabold">{report.overallPct}%</div>
              <div className="text-xs ink-muted">leitura total</div>
            </div>
            <div className="card p-3">
              <div className="font-display text-3xl font-extrabold">
                {report.gamesWon}/{report.gamesTotal}
              </div>
              <div className="text-xs ink-muted">desafios</div>
            </div>
            <div className="card flex flex-col items-center justify-center p-3">
              <div className="font-display text-sm font-bold leading-tight">{report.title}</div>
              <div className="text-xs ink-muted">patente</div>
            </div>
          </div>

          <h3 className="mt-6 font-display text-lg font-bold">Até onde você leu</h3>
          <div className="mt-2 space-y-2">
            {report.books.map((b) => (
              <button key={b.book.id} className="card block w-full p-3 text-left" onClick={() => navigate({ name: 'book', bookId: b.book.id })}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display font-bold" style={{ color: b.book.theme.primary }}>
                    {b.book.classic}
                  </span>
                  <span className="text-sm">{b.readPct}%</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-black/10">
                  <div className="h-full rounded-full" style={{ width: `${b.readPct}%`, background: b.book.theme.primary }} />
                </div>
                <div className="mt-1 text-xs ink-muted">
                  {b.book.area} · {b.pagesRead}/{b.pagesTotal} páginas · {b.gamesWon}/{b.gamesTotal} desafios
                  {b.avgScore ? ` · média ${b.avgScore}` : ''}
                  {b.lastPageTitle ? ` · parou em “${b.lastPageTitle}”` : ''}
                </div>
              </button>
            ))}
          </div>

          <Flourish className="mx-auto mt-5 h-4 w-44" />
          <h3 className="mt-3 font-display text-lg font-bold">Conceitos técnicos dominados</h3>
          {report.mastered.length ? (
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {report.mastered.map((c) => (
                <li key={c} className="chip"><Icon name="check" size={13} /> {c}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-sm ink-muted">Vença os desafios dos capítulos para dominar os conceitos.</p>
          )}
          {report.inProgress.length > 0 && (
            <>
              <h3 className="mt-4 font-display text-lg font-bold">Em consolidação</h3>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {report.inProgress.map((c) => (
                  <li key={c} className="chip"><Icon name="ampulheta" size={13} /> {c}</li>
                ))}
              </ul>
            </>
          )}

          <h3 className="mt-5 font-display text-lg font-bold">Metáforas aprendidas</h3>
          {report.metaphors.length ? (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.95rem]">
              {report.metaphors.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-sm ink-muted">Abra um livro para colecionar metáforas.</p>
          )}

          <h3 className="mt-5 font-display text-lg font-bold">Recomendações de próximos passos</h3>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[0.95rem]">
            {report.recommendations.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ol>
          <div className="no-print mt-6 border-t border-[var(--page-line)] pt-3">
            <DataInfo compact />
          </div>
          <Footer className="!pb-0" />
        </div>
      </div>

      <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-[var(--page-line)] bg-[var(--app-bg)]/95 px-3 pt-2 backdrop-blur safe-bottom">
        {msg && <p className="pb-1 text-center text-sm font-semibold">{msg}</p>}
        <div className="mx-auto grid max-w-3xl grid-cols-4 gap-2">
          <button
            className="btn btn-ghost !px-1 text-xs"
            onClick={() => {
              download(new Blob([reportToMarkdown(report)], { type: 'text/markdown;charset=utf-8' }), `diario-de-bordo-${stamp}.md`)
              flash('Markdown exportado!')
            }}
          >
            <Icon name="baixar" size={15} /> .md
          </button>
          <button
            className="btn btn-ghost !px-1 text-xs"
            onClick={async () => {
              download(await reportToPng(report), `diario-de-bordo-${stamp}.png`)
              flash('Imagem exportada!')
            }}
          >
            <Icon name="imagem" size={15} /> Imagem
          </button>
          <button className="btn btn-ghost !px-1 text-xs" onClick={() => window.print()}>
            <Icon name="arquivo" size={15} /> PDF
          </button>
          <button className="btn btn-primary !px-1 text-xs" onClick={share}>
            <Icon name="enviar" size={15} /> Enviar
          </button>
        </div>
      </div>
    </div>
  )
}
