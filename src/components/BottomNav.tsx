import { navigate } from '../lib/router'

export function BottomNav({ active }: { active: 'shelf' | 'diary' | 'settings' }) {
  const items = [
    { id: 'shelf', icon: '📚', label: 'Estante' },
    { id: 'diary', icon: '📜', label: 'Diário' },
    { id: 'settings', icon: '⚙️', label: 'Ajustes' },
  ] as const
  return (
    <nav className="no-print fixed inset-x-0 bottom-0 z-30 border-t-2 border-[#c8913e] safe-bottom leather !rounded-none" aria-label="Navegação principal">
      <div className="mx-auto flex max-w-md justify-around pt-1">
        {items.map((it) => (
          <button
            key={it.id}
            onClick={() => navigate({ name: it.id })}
            className="flex min-h-12 min-w-20 flex-col items-center justify-center rounded-xl px-3 font-display text-xs font-bold"
            style={{ color: active === it.id ? '#f0cf7a' : '#f6ebd3', opacity: active === it.id ? 1 : 0.8 }}
            aria-current={active === it.id ? 'page' : undefined}
          >
            <span className="text-xl leading-none">{it.icon}</span>
            {it.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
