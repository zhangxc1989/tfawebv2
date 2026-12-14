import { useLayoutEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/** 首屏加载 splash：显示 logo 动画后移除，逐项对齐同事 SiteSplash.astro */
export default function Splash() {
  useLayoutEffect(() => {
    const root = document.documentElement
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    root.setAttribute('data-splash-loading', '')
    const release = () => {
      if (!root.hasAttribute('data-splash-loading')) return
      root.removeAttribute('data-splash-loading')
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }
    const timer = window.setTimeout(release, 1800)
    const onLoad = () => window.setTimeout(release, 300)
    if (document.readyState === 'complete') onLoad()
    else window.addEventListener('load', onLoad, { once: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('load', onLoad)
      root.removeAttribute('data-splash-loading')
    }
  }, [])

  return (
    <div className="site-splash" data-site-splash aria-hidden="true">
      <picture className="site-splash__picture">
        <img src="/home-v2/splash-loading.webp" width={1600} height={900} alt="" />
      </picture>
    </div>
  )
}
