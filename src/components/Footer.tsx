/** Rodapé com os direitos autorais e o link para o LinkedIn da autora. */
export function Footer({ className = '' }: { className?: string }) {
  return (
    <footer className={`px-4 py-4 text-center text-xs leading-relaxed ink-muted ${className}`}>
      Todos os direitos reservados ©{' '}
      <a
        href="https://www.linkedin.com/in/marinamicas/"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold underline decoration-[#c8913e] underline-offset-2 hover:text-[var(--page-ink)]"
      >
        Marina Micas Jardim
      </a>{' '}
      2026
    </footer>
  )
}
