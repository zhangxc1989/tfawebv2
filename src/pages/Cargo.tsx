import { Link, useLocation } from 'react-router'
import Media from '../components/Media'
import Nav from '../sections/Nav'
import Footer from '../sections/Footer'
import PageHero from '../components/PageHero'
import Scenes from '../sections/Scenes'
import ModularSection from '../sections/ModularSection'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../hooks/usePageMeta'
import { useLang, pick, pickStyle } from '../i18n'
import { useContent } from '../contentStore'

/**
 * 货运机型页
 * 版面参考 TOFF MOBILITY Electric aircraft：
 * 机型上下排列，每台左右分栏，相邻机型左右交替
 */
export default function Cargo() {
  useReveal()
  const { lang } = useLang()
  const { content } = useContent()
  const MODELS = content.cargoModels
  const NAV = content.nav
  const UI = content.ui
  const { pathname } = useLocation()
  const SERIES = { cn: '鸿鹄货运型', en: 'Honghu Cargo' }
  const first = MODELS[0]

  usePageMeta()

  return (
    <main id="main-content" className="min-h-screen">
      <Nav />
      <PageHero
        watermark="C"
        crumb={pick(lang, NAV.product)}
        kicker="CARGO AIRCRAFT"
        title={SERIES}
        desc={first ? first.desc : { cn: '', en: '' }}
      />

      {/* 机型阵容切换：passenger / cargo */}
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex gap-7 overflow-x-auto border-b border-[var(--line)]">
          <Link
            to="/product"
            className={`shrink-0 border-b-2 pb-4 text-[15px] font-semibold transition-colors ${
              pathname === '/product'
                ? 'border-[var(--brand)] text-[var(--brand)]'
                : 'border-transparent text-[var(--ink-mute)] hover:text-[var(--ink)]'
            }`}
          >
            {pick(lang, { cn: '鸿鹄系列 · 载人', en: 'Passenger' })}
          </Link>
          <Link
            to="/product/cargo"
            className={`shrink-0 border-b-2 pb-4 text-[15px] font-semibold transition-colors ${
              pathname === '/product/cargo'
                ? 'border-[var(--brand)] text-[var(--brand)]'
                : 'border-transparent text-[var(--ink-mute)] hover:text-[var(--ink)]'
            }`}
          >
            {pick(lang, { cn: '鸿鹄货运型 · 载货', en: 'Cargo' })}
          </Link>
        </div>
      </div>

      {/* 多机型：上下排列，每台左右分栏且左右交替 */}
      <section className="border-t border-[var(--line)]">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-14 lg:py-20">
          <div className="sec-head reveal">
            <span className="dot" />
            <h3 className="text-[clamp(1.6rem,2.6vw,2.4rem)] font-bold">
              {pick(lang, { cn: '机型参数', en: 'Aircraft Models' })}
            </h3>
          </div>
          <p className="section-label reveal mt-3">AIRCRAFT MODELS</p>

          <div className="mt-8">
            {MODELS.map((m, i) => {
              const mediaFirst = i % 2 === 0
              const media = (
                <div className="reveal-scale">
                  <div className="aspect-[4/3] overflow-hidden rounded-[var(--toff-radius)] bg-[var(--paper-soft)]">
                    <Media
                      src={m.img}
                      alt={pick(lang, m.title)}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              )
              const info = (
                <div className="reveal">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[13px]">
                    <span className="text-[var(--ink-mute)]" style={pickStyle(m.maker)}>{pick(lang, m.maker)}</span>
                    <span className="font-semibold text-[var(--ink)]" style={pickStyle(m.status)}>{pick(lang, m.status)}</span>
                  </div>
                  <h3 className="mt-2 text-[clamp(1.9rem,3vw,2.9rem)] font-bold leading-tight text-[var(--ink)]" style={pickStyle(m.title)}>
                    {pick(lang, m.title)}
                  </h3>
                  <p className="mt-2 text-[14px] text-[var(--ink-soft)]" style={pickStyle(m.subtitle)}>{pick(lang, m.subtitle)}</p>
                  <p className="mt-3 max-w-[38em] text-[13.5px] leading-[1.85] text-[var(--ink-soft)]" style={pickStyle(m.desc)}>
                    {pick(lang, m.desc)}
                  </p>

                  {/* 关键指标大数字 */}
                  <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-5">
                    {m.metrics.map((metric, j) => (
                      <div key={j}>
                        <dt className="text-[12px] leading-snug text-[var(--ink-mute)]" style={pickStyle(metric.label)}>
                          {pick(lang, metric.label)}
                        </dt>
                        <dd
                          className="mt-1.5 whitespace-nowrap text-[clamp(1.4rem,2.2vw,2rem)] font-semibold leading-tight text-[var(--ink)]"
                          style={metric.color ? { color: metric.color } : undefined}
                        >
                          {metric.value}
                          {metric.unit && (
                            <span className="ml-0.5 text-[13px] font-normal text-[var(--ink-soft)]" style={pickStyle(metric.unit)}>
                              {pick(lang, metric.unit)}
                            </span>
                          )}
                        </dd>
                        {metric.note && (
                          <small className="mt-0.5 block text-[11px] text-[var(--ink-mute)]" style={pickStyle(metric.note)}>
                            {pick(lang, metric.note)}
                          </small>
                        )}
                      </div>
                    ))}
                  </dl>

                  {/* 完整规格表 */}
                  <dl className="mt-8 grid sm:grid-cols-2 gap-x-8 border-b border-[var(--line)]">
                    {m.specs.map((s, j) => (
                      <div key={j} className="border-t border-[var(--line)] py-3">
                        <dt className="text-[12.5px] text-[var(--ink-mute)]" style={pickStyle(s.label)}>{pick(lang, s.label)}</dt>
                        <dd className="mt-1 text-[14.5px] leading-snug text-[var(--ink)]" style={pickStyle(s.value)}>
                          {pick(lang, s.value)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-3 text-[11.5px] leading-relaxed text-[var(--ink-mute)]" style={pickStyle(m.note)}>
                    {pick(lang, m.note)}
                  </p>
                </div>
              )

              return (
                <article key={i} className="border-t border-[var(--line)] py-12 lg:py-16">
                  <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    {mediaFirst ? (
                      <>
                        {media}
                        {info}
                      </>
                    ) : (
                      <>
                        <div className="order-2 lg:order-1">{info}</div>
                        <div className="order-1 lg:order-2">{media}</div>
                      </>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 货运构型等模块化自定义板块：显示在机型参数之后，与载人型共用版式 */}
      {content.cargoSections.map((s) => (
        <ModularSection key={s.id} s={s} lang={lang} />
      ))}

      {/* 载货型应用场景 */}
      <Scenes
        data={content.cargoScenes}
        title={{ cn: '货运应用场景', en: 'Cargo Applications' }}
        showDesc
      />

      {/* 返回产品中心 */}
      <section className="mx-auto max-w-[1440px] px-6 lg:px-12 py-14">
        <Link to="/product" className="text-link">
          <span>←</span>
          {pick(lang, UI.backProduct)}
        </Link>
      </section>

      <Footer />
    </main>
  )
}
