import { StrictMode, useEffect, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import { LangProvider } from './i18n'
import { ContentProvider, useContent } from './contentStore'
import { ThemeEffect } from './theme'

/**
 * 启动闸门：内容（服务器/覆盖文件/本地草稿）加载完成前不渲染页面，
 * 避免访客先看到内置默认内容再闪变为正式内容。
 * 加载期间显示与首页主视觉同色的深色过渡屏，淡出后进入页面。
 */
function Boot({ children }: { children: ReactNode }) {
  const { loaded } = useContent()
  const [gone, setGone] = useState(false)
  useEffect(() => {
    if (loaded) {
      const t = setTimeout(() => setGone(true), 350)
      return () => clearTimeout(t)
    }
  }, [loaded])
  return (
    <>
      {loaded && children}
      {!gone && (
        <div
          className={`fixed inset-0 z-[999] grid place-items-center bg-[#0d1015] transition-opacity duration-300 ${
            loaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <span className="text-[12px] tracking-[0.45em] text-white/50 animate-pulse">
            TRANSFUTURE&nbsp;AVIATION
          </span>
        </div>
      )}
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <LangProvider>
        <ContentProvider>
          <ThemeEffect />
          <Boot>
            <App />
          </Boot>
        </ContentProvider>
      </LangProvider>
    </HashRouter>
  </StrictMode>,
)
