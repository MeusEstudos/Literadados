import { navigate } from '../lib/router'
import { Icon, type IconName } from './Icon'

/** Navegação inferior fixa (zona do polegar): Estante, Diário e Ajustes. */
export function BottomNav({ active }: { active: 'shelf' | 'diary' | 'settings' }) {
  const items = [
    { id: 'shelf', icon: 'estante' as IconName, label: 'Estante' },
    { id: 'diary', icon: 'pergaminho' as IconName, label: 'Diário' },
    { id: 'settings', icon: 'ajustes' as IconName, label: 'Ajustes' },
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
            <Icon name={it.icon} size={22} />
            {it.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
