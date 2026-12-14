import { useEffect } from 'react'
import { useContent } from './contentStore'
import type { FontSel } from './content'

/* ================= 字体预设 =================
 * 网络字体一律使用 fonts.googleapis.cn（谷歌官方国内镜像，国内外均可访问）。
 * 自定义字体可填任意字体族 CSS 值与外部样式表地址（如公司内网字体）。
 */

export interface FontPreset { label: string; stack: string; url?: string }

export const BODY_FONTS: FontPreset[] = [
  { label: '设计默认（系统黑体）', stack: '' },
  {
    label: '思源黑体 Noto Sans SC',
    stack: '"Noto Sans SC","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif',
    url: 'https://fonts.googleapis.cn/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap',
  },
  {
    label: '思源宋体 Noto Serif SC',
    stack: '"Noto Serif SC","Songti SC","SimSun",serif',
    url: 'https://fonts.googleapis.cn/css2?family=Noto+Serif+SC:wght@400;600;700&display=swap',
  },
  {
    label: '霞鹜文楷 LXGW WenKai',
    stack: '"LXGW WenKai","PingFang SC","Microsoft YaHei",sans-serif',
    url: 'https://fonts.googleapis.cn/css2?family=LXGW+WenKai:wght@400;700&display=swap',
  },
]

export const DISPLAY_FONTS: FontPreset[] = [
  { label: '跟随正文（默认）', stack: '' },
  {
    label: 'Archivo（现代无衬线）',
    stack: '"Archivo","Helvetica Neue",Arial,sans-serif',
    url: 'https://fonts.googleapis.cn/css2?family=Archivo:wght@400;500;600;700&display=swap',
  },
  {
    label: 'Inter（简洁中性）',
    stack: '"Inter","Helvetica Neue",Arial,sans-serif',
    url: 'https://fonts.googleapis.cn/css2?family=Inter:wght@400;500;600;700&display=swap',
  },
  {
    label: 'Space Grotesk（科技感）',
    stack: '"Space Grotesk","Helvetica Neue",Arial,sans-serif',
    url: 'https://fonts.googleapis.cn/css2?family=Space+Grotesk:wght@400;500;700&display=swap',
  },
  {
    label: 'Playfair Display（优雅衬线）',
    stack: '"Playfair Display","Times New Roman",serif',
    url: 'https://fonts.googleapis.cn/css2?family=Playfair+Display:wght@500;600;700&display=swap',
  },
]

export const NUM_FONTS: FontPreset[] = [
  { label: '设计默认（Archivo 等宽数字）', stack: '' },
  {
    label: 'Archivo',
    stack: '"Archivo","Helvetica Neue",Arial,sans-serif',
    url: 'https://fonts.googleapis.cn/css2?family=Archivo:wght@400;500;600;700&display=swap',
  },
  {
    label: 'IBM Plex Mono（工程感）',
    stack: '"IBM Plex Mono",Consolas,monospace',
    url: 'https://fonts.googleapis.cn/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap',
  },
  {
    label: 'Space Grotesk',
    stack: '"Space Grotesk","Helvetica Neue",Arial,sans-serif',
    url: 'https://fonts.googleapis.cn/css2?family=Space+Grotesk:wght@400;500;700&display=swap',
  },
]

const DEFAULT_BODY =
  '"Helvetica Neue","PingFang SC","Hiragino Sans GB","Microsoft YaHei",-apple-system,"Segoe UI",sans-serif'
const DEFAULT_NUM = '"Archivo","Helvetica Neue",Arial,sans-serif'

/** 把主题字体注入页面：CSS 变量 + 网络字体样式表 */
export function ThemeEffect() {
  const { content } = useContent()
  const t = content.theme

  useEffect(() => {
    const root = document.documentElement
    const pickStack = (sel: FontSel | undefined) => sel?.stack?.trim() || ''
    root.style.setProperty('--font-body', pickStack(t.body) || DEFAULT_BODY)
    root.style.setProperty('--font-display', pickStack(t.display) || 'var(--font-body)')
    root.style.setProperty('--font-num', pickStack(t.num) || DEFAULT_NUM)

    // 注入所需的网络字体样式表
    const urls = [t.body?.url, t.display?.url, t.num?.url].filter(Boolean) as string[]
    const id = 'tf-font-links'
    document.getElementById(id)?.remove()
    if (urls.length) {
      const wrap = document.createElement('span')
      wrap.id = id
      for (const u of [...new Set(urls)]) {
        const link = document.createElement('link')
        link.rel = 'stylesheet'
        link.href = u
        wrap.appendChild(link)
      }
      document.head.appendChild(wrap)
    }
  }, [t])

  return null
}
