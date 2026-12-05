import type { Reference } from '../types'

const kindLabel: Record<Reference['kind'], string> = {
  drive: '📁 Google Drive',
  livro: '📕 Livro',
  doc: '🌐 Documentação',
  artigo: '📰 Artigo',
}

export function References({ refs }: { refs: Reference[] }) {
  return (
    <div className="space-y-3">
      <p className="text-sm ink-muted">
        Fontes teóricas deste capítulo. Itens marcados com 📁 vêm da pasta “Engenharia, ciência e análise de dados” do Google Drive.
      </p>
      <ol className="space-y-2">
        {refs.map((r, i) => (
          <li key={i} className="card flex gap-3 p-3">
            <span className="font-display text-lg font-bold text-[#c8913e]">{i + 1}</span>
            <div className="min-w-0">
              <div className="text-xs font-semibold ink-muted">{kindLabel[r.kind]}</div>
              <div className="font-display font-bold leading-snug">{r.title}</div>
              {r.author && <div className="text-sm">{r.author}</div>}
              {r.note && <div className="text-xs ink-muted">{r.note}</div>}
              {r.url && (
                <a className="break-all text-xs underline" href={r.url} target="_blank" rel="noreferrer">
                  {r.url}
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
