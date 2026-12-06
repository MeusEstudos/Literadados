import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'
import type { BookId } from '../types'
import { DataInfo } from './DataInfo'
import { Icon } from './Icon'

/** Anotações do leitor por capítulo, salvas offline no IndexedDB. */
export function Notes({ bookId, chapterId }: { bookId: BookId; chapterId: string }) {
  const notes = useLiveQuery(() => db.notes.where('chapterId').equals(chapterId).reverse().sortBy('createdAt'), [chapterId]) ?? []
  const [text, setText] = useState('')

  async function add() {
    const t = text.trim()
    if (!t) return
    await db.notes.add({ bookId, chapterId, text: t, createdAt: Date.now() })
    setText('')
  }

  return (
    <div className="space-y-3">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        placeholder="Escreva sua anotação no diário…"
        className="card w-full resize-none p-3 font-serif text-[0.98rem] outline-none focus:ring-2 focus:ring-[#c8913e]"
      />
      <button className="btn btn-primary w-full" onClick={add} disabled={!text.trim()}>
        <Icon name="pena" size={18} /> Guardar anotação
      </button>
      <DataInfo compact />
      {notes.length === 0 && <p className="text-center text-sm ink-muted">Nenhuma anotação ainda neste capítulo.</p>}
      <ul className="space-y-2">
        {notes.map((n) => (
          <li key={n.id} className="card p-3">
            <p className="whitespace-pre-wrap text-[0.98rem]">{n.text}</p>
            <div className="mt-1 flex items-center justify-between text-xs ink-muted">
              <span>{new Date(n.createdAt).toLocaleString('pt-BR')}</span>
              <button className="underline" onClick={() => db.notes.delete(n.id!)}>
                apagar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
