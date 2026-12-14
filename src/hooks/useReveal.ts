import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { useLang } from '../i18n'

/** Adds .in to .reveal elements when they enter the viewport. 路由或语言切换后重新扫描。 */
export function useReveal() {
  const { pathname } = useLocation()
  const { lang } = useLang()

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    // 等一帧，确保新页面 DOM 已渲染
    const raf = requestAnimationFrame(() => {
      document.querySelectorAll('.reveal, .reveal-scale').forEach((el) => io.observe(el))
    })
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [pathname, lang])
}
