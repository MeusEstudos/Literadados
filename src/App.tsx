import { useEffect, useState } from 'react'
import { useRoute } from './lib/router'
import { usePrefs } from './lib/hooks'
import { configureFeedback } from './lib/feedback'
import { getBook } from './data/books'
import { Shelf } from './components/Shelf'
import { Reader } from './components/Reader'
import { Diary } from './components/Diary'
import { Settings } from './components/Settings'
import { BottomNav } from './components/BottomNav'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
}

/** Raiz do app: escolhe a tela pela rota (hash), aplica o tema e avisa quando o modo offline está pronto. */
export default function App() {
  const route = useRoute()
  const prefs = usePrefs()
  const [installEvt, setInstallEvt] = useState<BeforeInstallPromptEvent | null>(null)
  const [toast, setToast] = useState('')

  useEffect(() => {
    document.documentElement.dataset.theme = prefs.theme
    document.documentElement.style.setProperty('--font-scale', String(prefs.fontScale))
    configureFeedback({ sound: prefs.sound, haptics: prefs.haptics })
    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute('content', prefs.theme === 'noite' ? '#121a2e' : '#5B3A1E')
  }, [prefs])

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault()
      setInstallEvt(e as BeforeInstallPromptEvent)
    }
    const onReady = () => {
      setToast('Pronto para ler offline!')
      setTimeout(() => setToast(''), 3500)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('literadados:offline-ready', onReady)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('literadados:offline-ready', onReady)
    }
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route.name])

  let view: React.ReactNode
  if (route.name === 'book') {
    const book = getBook(route.bookId)
    view = book ? (
      <Reader key={book.id} book={book} initialPage={route.page} />
    ) : (
      <div className="p-8 text-center">
        Livro não encontrado.
        <BottomNav active="shelf" />
      </div>
    )
  } else if (route.name === 'diary') view = <Diary />
  else if (route.name === 'settings') view = <Settings />
  else
    view = (
      <Shelf
        installPrompt={!!installEvt}
        onInstall={async () => {
          await installEvt?.prompt()
          setInstallEvt(null)
        }}
      />
    )

  return (
    <>
      {view}
      {toast && (
        <div className="pop pointer-events-none fixed left-1/2 top-[max(0.75rem,env(safe-area-inset-top))] z-[60] max-w-[calc(100vw-2rem)] -translate-x-1/2 whitespace-nowrap text-center rounded-full bg-[#3a2412] px-4 py-1.5 font-display text-xs font-bold text-[#f6ebd3] sm:text-sm shadow-lg" role="status">
          {toast}
        </div>
      )}
    </>
  )
}
