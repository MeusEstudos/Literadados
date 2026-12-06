import type { Reference } from '../types'
import { Icon, type IconName } from './Icon'

const kindLabel: Record<Reference['kind'], { label: string; icon: IconName }> = {
  drive: { label: 'Google Drive', icon: 'pasta' },
  livro: { label: 'Livro', icon: 'livro' },
  doc: { label: 'Documentação', icon: 'globo' },
  artigo: { label: 'Artigo', icon: 'arquivo' },
}

/** Lista de referências do capítulo (arquivos do Drive, livros, documentação e artigos). */
export function References({ refs }: { refs: Reference[] }) {
  return (
    <div className="space-y-3">
      <p className="text-sm ink-muted">
        Fontes teóricas deste capítulo. Itens marcados como “Google Drive” vêm da pasta “Engenharia, ciência e análise de dados” do Google Drive.
      </p>
      <ol className="space-y-2">
        {refs.map((r, i) => (
          <li key={i} className="card flex gap-3 p-3">
            <span className="font-display text-lg font-bold text-[#c8913e]">{i + 1}</span>
            <div className="min-w-0">
              <div className="flex items-center gap-1 text-xs font-semibold ink-muted"><Icon name={kindLabel[r.kind].icon} size={13} /> {kindLabel[r.kind].label}</div>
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
