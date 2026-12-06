/**
 * Ícones SVG de traço (24×24) usados na interface no lugar de emojis,
 * para que o visual seja igual em qualquer aparelho e combine com o estilo dos livros.
 */

const PATHS = {
  livro: 'M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5c.8 0 1.5.7 1.5 1.5zM11 19h2',
  estante: 'M4 4h4v16H4zM10 4h4v16h-4zM15.5 5.2l3.8-1 4 15.4-3.8 1zM3 20h18',
  pergaminho: 'M7 4h11a2 2 0 0 1 0 4h-1v10a2 2 0 0 1-2 2H5a2 2 0 0 1 0-4h1V6a2 2 0 0 1 2-2zM9 9h5M9 12h5M9 15h3',
  ajustes:
    'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 14H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 7.1l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3.1V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 20.9 10H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  codigo: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  mapa: 'M9 4L3 6.5v13.5L9 17.5l6 2.5 6-2.5V4L15 6.5zM9 4v13.5M15 6.5V20',
  referencias: 'M5 4h10l4 4v12H5zM15 4v4h4M8 12h8M8 15h8M8 18h5',
  pena: 'M20 4c-6 0-11 4-13 11l-2 5 5-2c7-2 11-7 11-13zM7 15l5-5',
  dado: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01',
  trofeu: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M9 17h6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  x: 'M6 6l12 12M18 6L6 18',
  cadeado: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 15v2',
  voltar: 'M19 12H5M11 6l-6 6 6 6',
  avancar: 'M5 12h14M13 6l6 6-6 6',
  anterior: 'M15 5l-7 7 7 7',
  proxima: 'M9 5l7 7-7 7',
  menu: 'M4 7h16M4 12h16M4 17h16',
  sol: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  lua: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z',
  sepia: 'M6 3h9l3 3v15H6zM9 9h6M9 13h6M9 17h4',
  somLigado: 'M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11',
  somDesligado: 'M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6',
  vibrar: 'M8 3h8v18H8zM4 8v8M20 8v8M2 10v4M22 10v4',
  semVibrar: 'M8 3h8v18H8zM3 3l18 18',
  lixeira: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
  baixar: 'M12 4v11M7 10l5 5 5-5M5 20h14',
  imagem: 'M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5M15 9.5h.01',
  arquivo: 'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6',
  enviar: 'M4 12l16-8-6 16-3-6zM11 14l9-10',
  play: 'M7 4.5v15l12-7.5z',
  recarregar: 'M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7',
  bandeira: 'M5 21V4M5 4h12l-2 4 2 4H5',
  coroa: 'M3 8l4 4 5-7 5 7 4-4-2 11H5zM5 19h14',
  chave: 'M8 15a4 4 0 1 1 0-8 4 4 0 0 1 0 8zM12 11h9M18 11v3M15 11v2',
  ampulheta: 'M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9',
  pasta: 'M3 6h6l2 2h10v11H3z',
  globo: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  celular: 'M7 2h10v20H7zM11 18h2',
  copiar: 'M9 9h11v11H9zM5 15H4V4h11v1',
  boia: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6',
  lampiao: 'M9 3h6l1 3H8zM8 6h8l-1 9H9zM12 15v6M9 21h6',
  linkedin: 'M4 9h3v11H4zM5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM10 9h3v1.6c.6-1 1.8-1.8 3.4-1.8 2.6 0 3.6 1.7 3.6 4.4V20h-3v-6c0-1.4-.4-2.4-1.8-2.4-1.5 0-2.2 1-2.2 2.6V20h-3z',
} as const

export type IconName = keyof typeof PATHS

export function Icon({
  name,
  size = 20,
  className = '',
  strokeWidth = 2,
  title,
}: {
  name: IconName
  size?: number
  className?: string
  strokeWidth?: number
  title?: string
}) {
  const filled = name === 'play' || name === 'linkedin'
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={`inline-block shrink-0 ${className}`}
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
    >
      {title && <title>{title}</title>}
      <path d={PATHS[name]} />
    </svg>
  )
}

/** Naipes de baralho em SVG (copas e espadas), usados no tribunal da Rainha. */
export function Suit({ suit, size = 16, x, y }: { suit: 'copas' | 'espadas'; size?: number; x?: number; y?: number }) {
  const d =
    suit === 'copas'
      ? 'M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z'
      : 'M12 3s8 6 8 11a4 4 0 0 1-6.5 3.1L15 21H9l1.5-3.9A4 4 0 0 1 4 14c0-5 8-11 8-11z'
  const fill = suit === 'copas' ? '#c0392b' : '#24233a'
  if (x !== undefined && y !== undefined)
    return <path d={d} fill={fill} transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})`} />
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="inline-block" aria-hidden="true">
      <path d={d} fill={fill} />
    </svg>
  )
}
