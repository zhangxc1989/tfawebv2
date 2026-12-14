import type { CSSProperties, MouseEvent } from 'react'
import Media from '../components/Media'
import Nav from '../sections/Nav'
import Footer from '../sections/Footer'
import PageHero from '../components/PageHero'
import Credentials from '../sections/Credentials'
import { useReveal } from '../hooks/useReveal'
import { useLang, pick } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useContent } from '../contentStore'

/** 鼠标位置驱动的卡片柔光跟随 */
function trackPointer(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function Technology() {
  usePageMeta()
  useReveal()
  const { lang } = useLang()
  const { content } = useContent()
  const TECH = content.tech

  return (
    <main className="min-h-screen">
      <Nav />
      <PageHero
        watermark="T"
        kicker={pick(lang, TECH.heroKicker)}
        title={TECH.heroTitle}
        desc={TECH.heroDesc}
      />

      {/* 技术体系 */}
      <section className="mx-auto max-w-[1440px] px-6 lg:px-12 pb-20 lg:pb-28">
        <div className="sec-head reveal">
          <span className="dot" />
          <h3 className="text-[24px] lg:text-[30px] font-semibold tracking-wide">
            {pick(lang, TECH.sysTitle)}
          </h3>
        </div>
        <p className="reveal mt-3 text-[13px] tracking-[0.35em] text-[#4b4f57]">{pick(lang, TECH.sysKicker)}</p>

        <div className="mt-12 grid md:grid-cols-2 gap-x-12 gap-y-12">
          {TECH.sys.map((t, i) => (
            <div key={i} className="reveal border-t-2 border-[#14161a] pt-6">
              <span className="font-num text-[14px] tracking-[0.25em] text-[#4b4f57]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h4 className="mt-4 text-[19px] lg:text-[22px] font-semibold tracking-wide">{pick(lang, t.title)}</h4>
              <p className="mt-4 text-[14px] lg:text-[15px] leading-[1.95] text-[#4b4f57]">{pick(lang, t.desc)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 科研平台与成果 */}
      <section className="bg-[#0d1015] text-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-20 lg:py-28">
          <div className="sec-head dark reveal">
            <span className="dot" />
            <h3 className="text-[24px] lg:text-[30px] font-semibold tracking-wide">
              {pick(lang, TECH.platTitle)}
            </h3>
          </div>
          <p className="reveal mt-3 text-[13px] tracking-[0.35em] text-white/45">{pick(lang, TECH.platKicker)}</p>

          {/* 重点实验室：深色玻璃卡 + 鼠标柔光跟随（直角版式） */}
          <div className="mt-12 grid md:grid-cols-2 gap-4">
            {TECH.platforms.map((p, i) => (
              <article
                key={i}
                onMouseMove={trackPointer}
                style={{ '--d': `${i * 80}ms` } as CSSProperties}
                className="card-night sq reveal group p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="h-[3px] w-[3px] rounded-full bg-[var(--brand-400)]" />
                  <span className="text-[11px] tracking-[0.3em] text-white/40">
                    LAB {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h4 className="mt-5 text-[17px] lg:text-[20px] font-semibold leading-snug">
                  {pick(lang, p.title)}
                </h4>
                <p className="mt-3.5 text-[13.5px] leading-[1.9] text-white/55">
                  {pick(lang, p.desc)}
                </p>
              </article>
            ))}
          </div>

          {/* 成果数字 */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {TECH.stats.map((s, i) => (
              <div key={i} className="reveal border-t border-white/15 pt-5">
                <div className="flex items-baseline">
                  <span className="font-num text-[44px] lg:text-[56px] font-semibold leading-none">{s.n}</span>
                  <span className="ml-1 text-[15px] text-white/60">{pick(lang, s.unit)}</span>
                </div>
                <p className="mt-3 text-[13px] tracking-[0.15em] text-white/55">{pick(lang, s.label)}</p>
              </div>
            ))}
          </div>

          {/* 样机试验图集（动态列表，后台可增删排序） */}
          {TECH.gallery.length > 0 && (
            <div className="mt-14 space-y-10">
              {TECH.gallery.map((g, i) => (
                <figure key={i} className="reveal">
                  <div className="overflow-hidden">
                    <Media src={g.img} alt={pick(lang, g.caption)} className="w-full object-cover" />
                  </div>
                  {pick(lang, g.caption) && (
                    <figcaption className="mt-4 text-[12.5px] tracking-[0.15em] text-white/45">
                      {pick(lang, g.caption)}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 资质、专利与飞行记录 */}
      <Credentials />

      <Footer />
    </main>
  )
}
