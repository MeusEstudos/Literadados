import { useId } from 'react'

const LICENCA_URL = 'https://creativecommons.org/licenses/by-nc-sa/4.0/'

/**
 * Selo da licença CC BY-NC-SA 4.0 no formato dos badges do shields.io,
 * desenhado em SVG dentro do app para aparecer também offline.
 */
function LicenseBadge() {
  // ids únicos: o rodapé pode aparecer mais de uma vez na mesma tela
  const id = useId()
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="146" height="20" viewBox="0 0 146 20" role="img" aria-label="Licença: CC BY-NC-SA 4.0">
      <linearGradient id={`${id}b`} x2="0" y2="100%">
        <stop offset="0" stopColor="#bbb" stopOpacity=".1" />
        <stop offset="1" stopOpacity=".1" />
      </linearGradient>
      <clipPath id={`${id}c`}>
        <rect width="146" height="20" rx="3" fill="#fff" />
      </clipPath>
      <g clipPath={`url(#${id}c)`}>
        <rect width="51" height="20" fill="#555" />
        <rect x="51" width="95" height="20" fill="#9f9f9f" />
        <rect width="146" height="20" fill={`url(#${id}b)`} />
      </g>
      <g fill="#fff" textAnchor="middle" fontFamily="Verdana,Geneva,DejaVu Sans,sans-serif" fontSize="11">
        <text x="25.5" y="15" fill="#010101" fillOpacity=".3">License</text>
        <text x="25.5" y="14">License</text>
        <text x="97.5" y="15" fill="#010101" fillOpacity=".3">CC BY-NC-SA 4.0</text>
        <text x="97.5" y="14">CC BY-NC-SA 4.0</text>
      </g>
    </svg>
  )
}

/** Rodapé com a autoria (link para o LinkedIn da autora) e, abaixo, o selo da licença. */
export function Footer({ className = '' }: { className?: string }) {
  return (
    <footer className={`px-4 py-4 text-center text-xs leading-relaxed ink-muted ${className}`}>
      <p>
        © 2026 Desenvolvido por{' '}
        <span className="whitespace-nowrap">
        <a
          href="https://www.linkedin.com/in/marinamicas/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold underline decoration-[#c8913e] underline-offset-2 hover:text-[var(--page-ink)]"
        >
          Marina Micas Jardim
        </a>
        .
        </span>
      </p>
      <p className="mt-2 flex justify-center">
        <a href={LICENCA_URL} target="_blank" rel="license noopener noreferrer" title="Licença Creative Commons BY-NC-SA 4.0" className="inline-block rounded-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8913e]">
          <LicenseBadge />
        </a>
      </p>
    </footer>
  )
}
