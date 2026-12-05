import { useEffect } from 'react'
import { createPortal } from 'react-dom'

/** Gaveta deslizante inferior (zona do polegar) para as camadas de cada capítulo. */
export function BottomSheet({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean
  title: string
  onClose: () => void
  children: React.ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label={title} data-noflip>
      <button className="absolute inset-0 bg-[#1b1206]/55 backdrop-blur-[2px]" onClick={onClose} aria-label="Fechar painel" tabIndex={-1} />
      <div className="sheet-in paper relative flex max-h-[88dvh] w-full max-w-2xl flex-col rounded-t-3xl border-t-4 border-[#c8913e] shadow-2xl">
        <div className="flex items-center justify-between gap-3 px-5 pb-2 pt-3">
          <div className="mx-auto h-1.5 w-12 rounded-full bg-[var(--page-line)] absolute left-1/2 top-1.5 -translate-x-1/2" />
          <h2 className="mt-2 font-display text-lg font-bold">{title}</h2>
          <button className="btn btn-ghost mt-2 !min-h-9 !px-3 !py-1 text-sm" onClick={onClose}>
            Fechar
          </button>
        </div>
        <div className="no-scrollbar overflow-y-auto px-5 pb-8 safe-bottom">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
