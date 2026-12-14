import Media from '../components/Media'
import { Link, useParams } from 'react-router'
import Nav from '../sections/Nav'
import Footer from '../sections/Footer'
import { useReveal } from '../hooks/useReveal'
import { useLang, pick } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useContent } from '../contentStore'

/** 六大核心设计特点 —— 专题子页面 */
export default function FeatureDetail() {
  usePageMeta()
  useReveal()
  const { lang } = useLang()
  const { fid } = useParams()
  const { content } = useContent()
  const FEATURES = content.features
  const UI = content.ui
  const feature = FEATURES.find((f) => f.id === fid)

  if (!feature) {
    return (
      <main className="min-h-screen">
        <Nav />
        <div className="pt-[160px] pb-32 text-center">
          <p className="text-[#4b4f57]">404</p>
          <Link to="/product" className="btn-ghost mt-6 inline-flex">{pick(lang, UI.backProduct)}</Link>
        </div>
        <Footer />
      </main>
    )
  }

  const idx = FEATURES.indexOf(feature)
  const prev = FEATURES[(idx + FEATURES.length - 1) % FEATURES.length]
  const next = FEATURES[(idx + 1) % FEATURES.length]

  return (
    <main className="min-h-screen">
      <Nav />

      {/* 头部大图 */}
      <section className="relative h-[72vh] min-h-[480px] overflow-hidden bg-[#0d1015]">
        <Media src={feature.img} alt={pick(lang, feature.title)} className="w-full h-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1015]/85 via-[#0d1015]/20 to-[#0d1015]/40" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-12 pb-14 text-white">
            <p className="reveal font-num text-[14px] tracking-[0.4em] text-white/50">
              {pick(lang, content.featuresKicker)}&nbsp;{feature.idx}
            </p>
            <h1 className="reveal mt-5 text-[28px] lg:text-[48px] font-semibold leading-[1.2] max-w-[18em]">
              {pick(lang, feature.title)}
            </h1>
            <p className="reveal mt-4 text-white/70 text-[15px] lg:text-[17px] max-w-[36em]">
              {pick(lang, feature.short)}
            </p>
          </div>
        </div>
      </section>

      {/* 正文 */}
      <section className="mx-auto max-w-[900px] px-6 lg:px-12 py-16 lg:py-24">
        {feature.paras.map((p, i) => (
          <p key={i} className="reveal text-[16px] lg:text-[18px] leading-[2] text-[#14161a]/85 mb-8">
            {pick(lang, p)}
          </p>
        ))}

        <div className="hairline my-12" />

        {/* 上一篇 / 下一篇 */}
        <div className="grid md:grid-cols-2 gap-6">
          <Link to={`/product/features/${prev.id}`} className="reveal group border border-black/10 p-6 hover:border-[#14161a] transition-colors">
            <p className="text-[12px] tracking-[0.25em] text-[#4b4f57]">← {prev.idx}</p>
            <p className="mt-3 text-[15px] font-medium group-hover:text-[#2749e1] transition-colors">{pick(lang, prev.title)}</p>
          </Link>
          <Link to={`/product/features/${next.id}`} className="reveal group border border-black/10 p-6 text-right hover:border-[#14161a] transition-colors">
            <p className="text-[12px] tracking-[0.25em] text-[#4b4f57]">{next.idx} →</p>
            <p className="mt-3 text-[15px] font-medium group-hover:text-[#2749e1] transition-colors">{pick(lang, next.title)}</p>
          </Link>
        </div>

        <div className="mt-12 text-center">
          <Link to="/product#features" className="btn-ghost">
            {pick(lang, UI.backProduct)}
            <span className="arr">→</span>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
