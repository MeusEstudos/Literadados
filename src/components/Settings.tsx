import { useState } from 'react'
import { resetAll, savePrefs } from '../db'
import { usePrefs } from '../lib/hooks'
import { BottomNav } from './BottomNav'
import { Corners, Ribbon } from './Ornaments'
import { DataInfo } from './DataInfo'
import { Icon } from './Icon'
import { Footer } from './Footer'

/** Tela de Ajustes: nome, modo de leitura, tamanho do texto, som, vibração e dados locais. */
export function Settings() {
  const prefs = usePrefs()
  const [confirm, setConfirm] = useState(false)
  const [done, setDone] = useState(false)

  return (
    <div className="mx-auto min-h-dvh max-w-xl px-4 pb-28 safe-top-lg">
      <Ribbon>Ajustes do leitor</Ribbon>
      <div className="paper relative mt-5 space-y-5 rounded-2xl p-5 gold-rule">
        <Corners />
        <label className="block">
          <span className="font-display font-bold">Seu nome no Diário de Bordo</span>
          <input
            className="card mt-1 w-full p-3 outline-none focus:ring-2 focus:ring-[#c8913e]"
            value={prefs.readerName}
            placeholder="Ex.: Capitã Micas"
            onChange={(e) => savePrefs({ readerName: e.target.value })}
          />
        </label>
        <div>
          <span className="font-display font-bold">Modo de leitura</span>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(['dia', 'sepia', 'noite'] as const).map((t) => (
              <button key={t} className={`btn ${prefs.theme === t ? 'btn-primary' : 'btn-ghost'} text-sm`} onClick={() => savePrefs({ theme: t })}>
                <Icon name={t === 'dia' ? 'sol' : t === 'sepia' ? 'sepia' : 'lua'} size={16} /> {t === 'dia' ? 'Dia' : t === 'sepia' ? 'Sépia' : 'Noite'}
              </button>
            ))}
          </div>
        </div>
        <label className="block">
          <span className="font-display font-bold">Tamanho do texto: {Math.round(prefs.fontScale * 100)}%</span>
          <input
            type="range"
            min={0.85}
            max={1.5}
            step={0.05}
            value={prefs.fontScale}
            onChange={(e) => savePrefs({ fontScale: Number(e.target.value) })}
            className="mt-2 w-full accent-[#8a5a2b]"
          />
          <p className="reading mt-2" style={{ ['--font-scale' as string]: prefs.fontScale }}>
            “O mar é tudo.” Assim falou o Capitão Nemo.
          </p>
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button className="btn btn-ghost text-sm" onClick={() => savePrefs({ sound: !prefs.sound })}>
            <Icon name={prefs.sound ? 'somLigado' : 'somDesligado'} size={16} /> {prefs.sound ? 'Som de página' : 'Sem som'}
          </button>
          <button className="btn btn-ghost text-sm" onClick={() => savePrefs({ haptics: !prefs.haptics })}>
            <Icon name={prefs.haptics ? 'vibrar' : 'semVibrar'} size={16} /> {prefs.haptics ? 'Vibração' : 'Sem vibração'}
          </button>
        </div>
        <div id="dados" className="border-t border-[var(--page-line)] pt-4">
          <span className="flex items-center gap-1.5 font-display font-bold"><Icon name="cadeado" size={18} /> Onde ficam seus dados</span>
          <div className="mt-2">
            <DataInfo />
          </div>
        </div>
        <div className="border-t border-[var(--page-line)] pt-4">
          <span className="font-display font-bold">Recomeçar a expedição</span>
          <p className="text-sm ink-muted">Apaga progresso, desafios e anotações salvos neste aparelho.</p>
          {!confirm ? (
            <button className="btn btn-ghost mt-2 w-full text-sm" onClick={() => setConfirm(true)}>
              <Icon name="lixeira" size={16} /> Apagar meu progresso
            </button>
          ) : (
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button className="btn btn-ghost text-sm" onClick={() => setConfirm(false)}>
                Cancelar
              </button>
              <button
                className="btn text-sm !bg-[#7a2618] !text-white"
                onClick={async () => {
                  await resetAll()
                  setConfirm(false)
                  setDone(true)
                  setTimeout(() => setDone(false), 2000)
                }}
              >
                Sim, apagar
              </button>
            </div>
          )}
          {done && <p className="mt-2 text-center text-sm font-semibold">Progresso apagado.</p>}
        </div>
      </div>
      <div className="mt-5 text-center text-xs leading-relaxed ink-muted">
        <p>Literadados v1.0 · PWA offline-first (React, TypeScript, Tailwind, Vite, Dexie).</p>
        <p>Inspirado em Jules Verne, Lewis Carroll e Antoine de Saint-Exupéry.</p>
      </div>
      <Footer />
      <BottomNav active="settings" />
    </div>
  )
}
