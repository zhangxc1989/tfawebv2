import { useEffect } from 'react'
import { useLang } from '../i18n'

function upsertMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

const META = {
  cn: {
    title: '华羽先翔 TransFuture Aviation | 全倾转 eVTOL 先行者',
    desc: '中国全倾转 eVTOL 技术路线先行者 —— 鸿鹄 MARK 系列 eVTOL，让未来立体交通从实验室飞向城市上空。',
  },
  en: {
    title: 'TransFuture Aviation | Pioneer of Fully-Tilting eVTOL',
    desc: "China's pioneer of the fully-tilting eVTOL technology route — the Honghu MARK series eVTOL, bringing future three-dimensional transportation from the lab to the city sky.",
  },
} as const

/**
 * 全站统一标签页标题与 SEO 元数据（按当前语言切换）。
 * 所有页面固定使用站级标题，不随页面内容变化。
 */
export function usePageMeta() {
  const { lang } = useLang()
  useEffect(() => {
    const m = META[lang]
    document.title = m.title
    upsertMeta('name', 'description', m.desc)
    upsertMeta('property', 'og:title', m.title)
    upsertMeta('property', 'og:description', m.desc)
    upsertMeta('name', 'twitter:title', m.title)
    upsertMeta('name', 'twitter:description', m.desc)
  }, [lang])
}
