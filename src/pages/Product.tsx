import { Link, useLocation } from 'react-router'
import Media from '../components/Media'
import Nav from '../sections/Nav'
import Footer from '../sections/Footer'
import PageHero from '../components/PageHero'
import Specs from '../sections/Specs'
import Features from '../sections/Features'
import Scenes from '../sections/Scenes'
import ModularSection from '../sections/ModularSection'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../hooks/usePageMeta'
import { useLang, pick } from '../i18n'
import { useContent } from '../contentStore'

export default function Product() {
  useReveal()
  const { lang } = useLang()
  const { content } = useContent()
  const { pathname } = useLocation()
  const NAV = content.nav

  usePageMeta()

  return (
    <main className="min-h-screen">
      <Nav />
      <PageHero
        watermark="P"
        crumb={pick(lang, NAV.product)}
        kicker={pick(lang, content.product.heroKicker)}
        title={content.product.heroTitle}
        desc={content.product.heroDesc}
      />

      {/* 机型阵容切换：passenger / cargo */}
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex gap-7 overflow-x-auto border-b border-[var(--line)]">
          <Link
            to="/product"
            className={`shrink-0 border-b-2 pb-4 text-[15px] font-semibold transition-colors ${
              pathname === '/product'
                ? 'border-[var(--brand)] text-[var(--brand)]'
                : 'border-transparent text-[#4b4f57] hover:text-[var(--ink)]'
            }`}
          >
            {pick(lang, { cn: '鸿鹄系列 · 载人', en: 'Passenger' })}
          </Link>
          <Link
            to="/product/cargo"
            className={`shrink-0 border-b-2 pb-4 text-[15px] font-semibold transition-colors ${
              pathname === '/product/cargo'
                ? 'border-[var(--brand)] text-[var(--brand)]'
                : 'border-transparent text-[#4b4f57] hover:text-[var(--ink)]'
            }`}
          >
            {pick(lang, { cn: '鸿鹄货运型 · 载货', en: 'Cargo' })}
          </Link>
        </div>
      </div>

      {/* 产品概览 */}
      <section id="overview" className="scroll-mt-[72px]">
        <div className="relative h-[62vh] min-h-[420px] overflow-hidden">
          <Media src={content.product.overview.img} alt="Honghu" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1015]/70 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="mx-auto max-w-[1440px] px-6 lg:px-12 pb-10 text-white">
              <p className="reveal text-[12px] tracking-[0.4em] text-white/60 mb-3">{pick(lang, content.product.overview.kicker)}</p>
              <h2 className="reveal text-[30px] lg:text-[44px] font-semibold tracking-wide">
                {pick(lang, content.product.overview.title)}
              </h2>
              <p className="reveal mt-3 max-w-[36em] text-white/75 text-[14.5px] leading-relaxed">
                {pick(lang, content.product.overview.desc)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 性能参数规格：大数字带（数据与首页共用，可在后台维护） */}
      <section id="specs" className="scroll-mt-[72px]">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 pt-16 lg:pt-24">
          <div className="sec-head reveal">
            <span className="dot" />
            <h3 className="text-[26px] lg:text-[34px] font-semibold tracking-wide">{pick(lang, NAV.sub.specs)}</h3>
          </div>
          <p className="reveal mt-3 text-[13px] tracking-[0.35em] text-[#4b4f57]">{pick(lang, content.product.specsKicker)}</p>
        </div>
        <Specs />
      </section>

      {/* 模块化自定义板块（可在后台增删/排序/改版式） */}
      {content.product.sections.map((s) => (
        <ModularSection key={s.id} s={s} lang={lang} />
      ))}

      {/* 六大核心设计特点（可点击进专题子页面） */}
      <Features withId />

      {/* 四大应用场景 */}
      <Scenes withId showDesc />

      <Footer />
    </main>
  )
}
