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

/** Uzbek typography per brand guide: o‘ and g‘ use U+2018, ta’mir-style apostrophes use U+2019 */
const uzType = (s: string): string => s.replace(/([oOgG])'/g, '$1\u2018').replace(/(\p{L})'(\p{L})/gu, '$1\u2019$2')

/** translate an Uzbek source string (non-reactive; call from components that use useT) */
export const tr = (s: string): string => (useLang.getState().lang === 'ru' ? ru[s] ?? s : uzType(s))

/** hook: re-renders the component when the language changes */
export function useT() {
  const lang = useLang((s) => s.lang)
  return (s: string) => (lang === 'ru' ? ru[s] ?? s : uzType(s))
}
