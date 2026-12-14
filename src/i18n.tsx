import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'cn' | 'en'
export type Bi = { cn: string; en: string; /** 自定义字体颜色（可选，后台可视化调整） */ color?: string }

/** 有 color 字段时返回内联样式对象，用于前台渲染自定义字体颜色 */
export function pickStyle(f?: Bi): { color: string } | undefined {
  return f?.color ? { color: f.color } : undefined
}

const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: 'cn',
  setLang: () => {},
})

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    return (localStorage.getItem('tf-lang') as Lang) || 'cn'
  })
  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem('tf-lang', l)
  }
  useEffect(() => {
    document.documentElement.lang = lang === 'cn' ? 'zh-CN' : 'en'
  }, [lang])
  return <LangCtx.Provider value={{ lang, setLang }}>{children}</LangCtx.Provider>
}

export function useLang() {
  return useContext(LangCtx)
}

/** 取当前语言文本 */
export function pick(lang: Lang, b: Bi): string {
  return lang === 'cn' ? b.cn : b.en
}
