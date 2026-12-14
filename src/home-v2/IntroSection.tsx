import { useContent } from '../contentStore'
import { useLang, pick } from '../i18n'

/** "告别拥堵，空中速达"：双层文字 + 滚动 clip-path 揭示，逐项对齐同事 index.astro */
export default function IntroSection() {
  const { lang } = useLang()
  const { content } = useContent()
  const I = content.homeV2.intro

  return (
    <section className="home-intro" data-home-intro aria-labelledby="home-intro-title">
      {[false, true].map((overShadow) => (
        <div
          className={`home-intro__copy${overShadow ? ' home-intro__copy--over-shadow' : ''}`}
          aria-hidden={overShadow ? true : undefined}
          key={String(overShadow)}
        >
          <h2 className="home-intro__title" id={overShadow ? undefined : 'home-intro-title'}>{pick(lang, I.title)}</h2>
          <p className="home-intro__description">{pick(lang, I.description)}</p>
        </div>
      ))}
    </section>
  )
}
