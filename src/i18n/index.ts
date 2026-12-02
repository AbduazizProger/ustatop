import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { ru } from './ru'

export type Lang = 'uz' | 'ru'

interface LangState { lang: Lang; setLang: (l: Lang) => void }

export const useLang = create<LangState>()(
  persist(
    (set) => ({
      lang: 'uz',
      setLang: (lang) => { set({ lang }); document.documentElement.lang = lang },
    }),
    { name: 'ustatop-lang', onRehydrateStorage: () => (s) => { if (s) document.documentElement.lang = s.lang } },
  ),
)

/** translate an Uzbek source string (non-reactive; call from components that use useT) */
export const tr = (s: string): string => (useLang.getState().lang === 'ru' ? ru[s] ?? s : s)

/** hook: re-renders the component when the language changes */
export function useT() {
  const lang = useLang((s) => s.lang)
  return (s: string) => (lang === 'ru' ? ru[s] ?? s : s)
}
