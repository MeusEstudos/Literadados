import type { Book } from '../types'

/** Ícones e ornamentos SVG no traço ilustrado da referência (contorno marrom, preenchimento quente). */

export function GearIcon({ size = 22, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill={color}
        d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3.2h-4l-.3 2.7a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1c.5.4 1.1.7 1.7 1l.3 2.7h4l.3-2.7c.6-.3 1.2-.6 1.7-1l2.5 1 2-3.5zM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"
      />
    </svg>
  )
}

export function FlaskIcon({ size = 22, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill={color} d="M9 2h6v2h-1v5.2l5.6 9.4A2.3 2.3 0 0 1 17.6 22H6.4a2.3 2.3 0 0 1-2-3.4L10 9.2V4H9zm3 9.6L8.4 17h7.2z" />
      <circle cx="10.5" cy="18.5" r="1" fill="#fff8e6" />
      <circle cx="13.5" cy="16.5" r=".7" fill="#fff8e6" />
    </svg>
  )
}

export function ChartIcon({ size = 22, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill={color} d="M3 3h2v16h16v2H3z" />
      <rect x="7" y="12" width="3" height="6" rx=".6" fill={color} />
      <rect x="12" y="8" width="3" height="10" rx=".6" fill={color} />
      <rect x="17" y="5" width="3" height="13" rx=".6" fill={color} />
    </svg>
  )
}

export function BookIcon({ book, size = 22, color }: { book: Book; size?: number; color?: string }) {
  const c = color ?? book.theme.primary
  if (book.icon === 'gear') return <GearIcon size={size} color={c} />
  if (book.icon === 'flask') return <FlaskIcon size={size} color={c} />
  return <ChartIcon size={size} color={c} />
}

/** Florão dourado usado como divisor. */
export function Flourish({ className = '', color = '#c8913e' }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 240 20" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <path d="M0 10h92M148 10h92" stroke={color} strokeWidth="1.2" opacity=".7" />
      <path
        d="M120 2c6 5 6 11 0 16-6-5-6-11 0-16zM104 10c4-4 9-4 12 0-3 4-8 4-12 0zM136 10c-4-4-9-4-12 0 3 4 8 4 12 0z"
        fill={color}
      />
      <circle cx="96" cy="10" r="2" fill={color} />
      <circle cx="144" cy="10" r="2" fill={color} />
    </svg>
  )
}

/** Faixa (ribbon) de pergaminho com pontas dobradas, como os títulos dos painéis da imagem. */
export function Ribbon({
  children,
  color = '#f3e0b8',
  className = '',
  small = false,
}: {
  children: React.ReactNode
  color?: string
  className?: string
  small?: boolean
}) {
  return (
    <div className={`relative isolate mx-auto w-fit max-w-full ${small ? 'px-6 py-1.5 sm:px-7' : 'px-6 py-2 sm:px-8'} ${className}`}>
      <svg className="absolute inset-0 -z-10 h-full w-full overflow-visible" viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M14 7 L0 5 L7 21 L0 37 L20 36 Z" fill="#b07a43" stroke="#5b3a1e" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
        <path d="M186 7 L200 5 L193 21 L200 37 L180 36 Z" fill="#b07a43" stroke="#5b3a1e" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
        <path d="M12 2 Q100 -1 188 2 L188 37 Q100 34 12 37 Z" fill={color} stroke="#5b3a1e" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        <path d="M16 6 Q100 2 184 6" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className={`text-center font-display font-bold leading-tight text-[#2b2a3a] [overflow-wrap:anywhere] [text-wrap:balance] ${small ? 'text-[0.8rem]' : 'text-[0.86rem] sm:text-[0.98rem]'}`}>
        {children}
      </div>
    </div>
  )
}

/** Cantoneiras douradas para molduras. */
export function Corners({ color = '#c8913e' }: { color?: string }) {
  const c = (
    <path d="M2 14V4a2 2 0 0 1 2-2h10M6 10V6h4" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  )
  return (
    <div className="pointer-events-none absolute inset-1.5" aria-hidden="true">
      <svg className="absolute left-0 top-0" width="18" height="18">{c}</svg>
      <svg className="absolute right-0 top-0 rotate-90" width="18" height="18">{c}</svg>
      <svg className="absolute bottom-0 right-0 rotate-180" width="18" height="18">{c}</svg>
      <svg className="absolute bottom-0 left-0 -rotate-90" width="18" height="18">{c}</svg>
    </div>
  )
}
