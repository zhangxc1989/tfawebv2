import type { CSSProperties, MouseEvent } from 'react'
import Media from '../components/Media'
import { Link } from 'react-router'
import { useLang, pick } from '../i18n'
import { useContent } from '../contentStore'

/** 鼠标位置驱动的柔光跟随 */
function trackPointer(e: MouseEvent<HTMLAnchorElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}

/** 六大核心设计特点 —— 深色板块，卡片可点击进入专题子页面 */
export default function Features({ withId = false }: { withId?: boolean }) {
  const { lang } = useLang()
  const { content } = useContent()
  const FEATURES = content.features
  const NAV = content.nav
  return (
    <div
      id={withId ? 'features' : undefined}
      className="relative bg-[var(--night)] text-white overflow-hidden scroll-mt-[72px]"
    >
      <Media src={content.featuresBg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.16]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--night)]/60 via-transparent to-[var(--night)]/70" />
      <div className="absolute inset-0 grid-lines opacity-[0.12]" />
      <div className="noise pointer-events-none absolute inset-0 opacity-10" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12 py-14 lg:py-20">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <div>
            <div className="sec-head dark reveal">
              <span className="dot" />
              <h3 className="text-[clamp(1.4rem,2.2vw,2rem)] font-bold text-white">
                {pick(lang, NAV.sub.features)}
              </h3>
            </div>
            <p className="reveal mt-3 text-[12px] tracking-[0.28em] text-[var(--mint)] font-semibold">
              {pick(lang, content.featuresKicker)}
            </p>
          </div>
          <Link
            to="/product#features"
            className="reveal inline-flex items-center gap-2 text-[12.5px] tracking-[0.2em] text-white/50 hover:text-white transition-colors"
          >
            {pick(lang, NAV.product)}
            <span className="arr">→</span>
          </Link>
        </div>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => (
            <Link
              key={f.id}
              to={`/product/features/${f.id}`}
              onMouseMove={trackPointer}
              style={{ '--d': `${i * 80}ms` } as CSSProperties}
              className="reveal card-night group flex flex-col p-6 min-h-[190px]"
            >
              {/* 顶部：序号 + 箭头 */}
              <div className="flex items-start justify-between">
                <span className="font-num text-[13px] tracking-[0.25em] text-white/35">{f.idx}</span>
                <span className="grid place-items-center w-8 h-8 rounded-full border border-white/15 text-white/60 transition-all duration-500 ease-out group-hover:bg-[var(--brand)] group-hover:border-[var(--brand)] group-hover:text-white">
                  <span className="arr text-[13px]">→</span>
                </span>
              </div>

              <h4 className="mt-5 text-[17px] lg:text-[19px] font-bold leading-snug">
                {pick(lang, f.title)}
              </h4>
              <p className="mt-2.5 text-[13px] leading-[1.7] text-white/55 flex-1">
                {pick(lang, f.short)}
              </p>

              <span className="mt-4 text-[11px] tracking-[0.22em] text-white/40 group-hover:text-white/85 transition-colors">
                {pick(lang, content.viewFeature)}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
