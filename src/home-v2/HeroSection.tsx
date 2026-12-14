import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { useContent } from '../contentStore'
import { useLang, pick } from '../i18n'
import { initHomeHeroScroll } from './scripts/scrollAnimations'
import { initHomeHeroBlur } from './scripts/heroBlur'

/** 首屏：视频 + WebGL 渐变模糊 + 滚动叙事，逐项对齐同事 HomeHero.astro */
export default function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { lang } = useLang()
  const { content } = useContent()
  const H = content.homeV2.hero

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const stopScroll = initHomeHeroScroll(el)
    const stopBlur = initHomeHeroBlur(el)
    return () => {
      stopScroll?.()
      stopBlur?.()
    }
  }, [])

  return (
    <section className="home-hero" ref={ref} data-home-hero aria-labelledby="home-hero-title">
      <div className="home-hero__stage" data-home-hero-stage data-blur-resolution="4k">
        <video className="home-hero__video" src={H.video} autoPlay muted loop playsInline aria-hidden="true" />
        <canvas className="home-hero__blur" data-home-hero-blur aria-hidden="true" />
        <div className="home-hero__initial-scrim" aria-hidden="true" />
        <div className="home-hero__scrim" aria-hidden="true" />
        <div className="home-hero__scroll-cue" data-home-hero-scroll-cue>
          <span className="home-hero__scroll-icon material-symbols-outlined" aria-hidden="true">arrow_downward</span>
          <span className="home-hero__scroll-label">{pick(lang, H.scrollCue)}</span>
          <span>{pick(lang, H.scrollText)}</span>
        </div>
      </div>

      <div className="home-hero__content">
        <div className="home-hero__content-inner" data-home-hero-content>
          <div className="home-hero__intro">
            <h1 id="home-hero-title" className="home-hero__title" data-home-hero-copy>{pick(lang, H.title)}</h1>
            <p className="home-hero__description" data-home-hero-copy>{pick(lang, H.description)}</p>
            <Link to="/product" className="home-hero__entry" data-route-link data-home-hero-copy>
              {pick(lang, H.cta)}
              <span className="home-hero__entry-icon material-symbols-outlined" aria-hidden="true">arrow_right_alt</span>
            </Link>
          </div>

          <div className="home-hero__highlights-window" data-home-hero-highlights-window>
            <ul className="home-hero__highlights" aria-label={pick(lang, H.highlightsAria)}>
              {H.highlights.map((h, index) => (
                <li className="hero-highlight" data-home-hero-highlight key={index}>
                  <div className="hero-highlight__content">
                    <div className="hero-highlight__label">
                      <span className="hero-highlight__icon material-symbols-outlined" aria-hidden="true">{h.icon}</span>
                      <span>{pick(lang, h.label)}</span>
                    </div>
                    <h2>{pick(lang, h.title)}</h2>
                    <p>{pick(lang, h.description)}</p>
                  </div>
                  <Link to="/product" className="hero-highlight__link link-underline" data-route-link>{pick(lang, h.linkText)}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
