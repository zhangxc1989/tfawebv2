import { useEffect } from 'react'
import './home-v2.css'
import Nav from '../sections/Nav'
import Footer from '../sections/Footer'
import Splash from './Splash'
import HeroSection from './HeroSection'
import IntroSection from './IntroSection'
import FlightRoutesSection from './FlightRoutesSection'
import FullTiltSection from './FullTiltSection'
import { initSiteScroll } from './scripts/scrollAnimations'

/** 主页 V2：特效逐项对齐同事 Astro 站点；导航/页脚/配色/管理入口沿用用户原有项目 */
export default function HomeV2() {
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-home-v2', '')
    const prevColor = document.body.style.backgroundColor

    // 导航用用户原版 Nav（固定顶栏，不参与同事的滚动隐藏特效）
    // 页脚用用户原版 Footer，不启用同事的 footer 回弹（那是配合同事视觉设计的）
    const backToTop = document.querySelector<HTMLElement>('.back-to-top')
    let stopSite: (() => void) | undefined
    if (backToTop) stopSite = initSiteScroll(null, backToTop, null)

    return () => {
      root.removeAttribute('data-home-v2')
      root.removeAttribute('data-splash-loading')
      root.removeAttribute('data-footer-bounce')
      document.body.style.backgroundColor = prevColor
      stopSite?.()
    }
  }, [])

  return (
    <>
      <span id="top" aria-hidden="true" />
      <Splash />
      <a className="skip-link" href="#main-content">跳转到主要内容</a>
      <Nav />
      <main className="hv2-main" id="main-content" tabIndex={-1}>
        <div className="hv2-page-content">
          <HeroSection />
          <IntroSection />
          <div className="home-flight-scenes" data-home-flight-scenes>
            <FlightRoutesSection />
            <FullTiltSection />
          </div>
        </div>
      </main>
      <div data-site-footer>
        <Footer />
      </div>
      <a className="back-to-top" href="#top" aria-label="返回顶部" inert>
        <span className="back-to-top__icon material-symbols-outlined" aria-hidden="true">arrow_upward</span>
      </a>
      <div className="route-curtain" aria-hidden="true" />
    </>
  )
}
