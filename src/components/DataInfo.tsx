import { Icon } from './Icon'

/** Explica onde os dados do leitor ficam salvos (IndexedDB local, sem servidor). */
export function DataInfo({ compact = false }: { compact?: boolean }) {
  if (compact)
    return (
      <p className="flex items-start gap-1.5 text-xs leading-snug ink-muted">
        <Icon name="cadeado" size={14} className="mt-0.5" />
        <span>Salvo só neste aparelho, no banco IndexedDB “literadados” do navegador. Nada é enviado para servidores.</span>
      </p>
    )
  return (
    <div className="space-y-2 text-sm leading-relaxed">
      <p>
        Tudo o que você registra no Literadados fica salvo <strong>somente neste aparelho, dentro deste navegador</strong>, no banco de dados local{' '}
        <strong>IndexedDB</strong> chamado <code className="rounded bg-black/10 px-1 font-mono text-xs">literadados</code>:
      </p>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          <strong>progress</strong>: páginas lidas e a última página de cada livro;
        </li>
        <li>
          <strong>games</strong>: desafios vencidos, melhor pontuação e tentativas;
        </li>
        <li>
          <strong>notes</strong>: suas anotações por capítulo;
        </li>
        <li>
          <strong>settings</strong>: seu nome no Diário de Bordo, modo de leitura, tamanho do texto, som e vibração.
        </li>
      </ul>
      <p>
        Os arquivos do app (textos dos livros, ilustrações e fontes) ficam no <strong>Cache Storage</strong> do service worker, para funcionar offline.
      </p>
      <p>
        <strong>Nada é enviado para servidores</strong> e não há conta nem login. Por isso os dados não passam de um aparelho ou navegador para outro, e
        são apagados se você limpar os dados do site no navegador ou desinstalar o app. Para guardar uma cópia, exporte o Diário de Bordo.
      </p>
    </div>
  )
}
