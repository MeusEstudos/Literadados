import { useMemo, useState } from 'react'
import hljs from 'highlight.js/lib/core'
import python from 'highlight.js/lib/languages/python'
import sql from 'highlight.js/lib/languages/sql'
import yaml from 'highlight.js/lib/languages/yaml'
import bash from 'highlight.js/lib/languages/bash'
import type { CodeLayer } from '../types'
import { tapSound, vibrate } from '../lib/feedback'
import { Icon } from './Icon'

hljs.registerLanguage('python', python)
hljs.registerLanguage('sql', sql)
hljs.registerLanguage('yaml', yaml)
hljs.registerLanguage('bash', bash)
// DAX (Power BI): definição compacta própria
hljs.registerLanguage('dax', () => ({
  name: 'DAX',
  case_insensitive: true,
  keywords: {
    keyword: 'VAR RETURN IN',
    built_in:
      'CALCULATE SUM SUMX DIVIDE FILTER ALL ALLEXCEPT SAMEPERIODLASTYEAR DATEADD SWITCH TRUE FALSE IF AVERAGE COUNTROWS DISTINCTCOUNT RELATED VALUES SELECTEDVALUE TOTALYTD',
  },
  contains: [
    hljs.QUOTE_STRING_MODE,
    hljs.C_LINE_COMMENT_MODE,
    { scope: 'comment', begin: /--/, end: /$/ },
    hljs.C_NUMBER_MODE,
    { scope: 'title', begin: /^[\p{L}][\p{L}\d %]*(?=\s*=)/u },
    { scope: 'variable', begin: /\[[^\]]+\]/ },
  ],
}))

/** Camada "Ver Código": código com realce de sintaxe, botão de copiar e explicação. */
export function CodeBlock({ code }: { code: CodeLayer }) {
  const [copied, setCopied] = useState(false)
  const html = useMemo(() => hljs.highlight(code.source, { language: code.language }).value, [code])

  async function copy() {
    try {
      await navigator.clipboard.writeText(code.source)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = code.source
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    tapSound()
    vibrate(10)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="space-y-3">
      <p className="reading text-[0.95em]">{code.explanation}</p>
      <div className="code-surface overflow-hidden" data-noflip>
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex gap-1" aria-hidden="true">
              <i className="h-2.5 w-2.5 rounded-full bg-[#e0743f]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#f5c542]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#2e9aa6]" />
            </span>
            <span className="truncate font-mono text-xs text-[#f0cf7a]">{code.filename}</span>
          </div>
          <button onClick={copy} className="inline-flex items-center gap-1 rounded-full border border-[#c8913e]/60 px-3 py-1 font-mono text-xs text-[#f6ebd3] active:scale-95">
            <Icon name={copied ? 'check' : 'copiar'} size={14} /> {copied ? 'Copiado' : 'Copiar'}
          </button>
        </div>
        <pre className="no-scrollbar overflow-x-auto p-3 text-[12.5px] leading-[1.6]">
          <code className="font-mono" dangerouslySetInnerHTML={{ __html: html }} />
        </pre>
      </div>
      <p className="text-xs ink-muted">{code.label}</p>
    </div>
  )
}
