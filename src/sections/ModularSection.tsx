import type { CSSProperties } from 'react'
import Media from '../components/Media'
import { pick, pickStyle, type Lang } from '../i18n'
import type { ProductSection } from '../content'

/* ---------- 模块化板块渲染（四种版式，载人型 / 载货型共用） ---------- */

function SectionText({ s, lang, light }: { s: ProductSection; lang: Lang; light?: boolean }) {
  const sub = light ? 'text-white/60' : 'text-[var(--ink-soft)]'
  const body = light ? 'text-white/75' : 'text-[#3c4048]'
  return (
    <div>
      {pick(lang, s.kicker) && (
        <p className={`reveal eyebrow ${light ? 'dark' : ''} mb-3`} style={pickStyle(s.kicker)}>{pick(lang, s.kicker)}</p>
      )}
      <h2 className="reveal text-[26px] lg:text-[38px] font-semibold tracking-wide leading-snug" style={pickStyle(s.title)}>
        {pick(lang, s.title)}
      </h2>
      {pick(lang, s.desc) && (
        <p className={`reveal mt-3.5 text-[14.5px] leading-[1.85] ${sub}`} style={pickStyle(s.desc)}>{pick(lang, s.desc)}</p>
      )}
      {s.paras.map((p, i) => (
        <p key={i} className={`reveal mt-4 text-[14.5px] leading-[1.95] ${body}`} style={pickStyle(p)}>{pick(lang, p)}</p>
      ))}
    </div>
  )
}

export default function ModularSection({ s, lang }: { s: ProductSection; lang: Lang }) {
  if (s.layout === 'cards') {
    return (
      <section id={`sec-${s.id}`} className="scroll-mt-[72px]">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16 lg:py-24">
          <div className="max-w-[820px]">
            <SectionText s={s} lang={lang} />
          </div>
          <div className="mt-10 lg:mt-14 grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {(s.items ?? []).map((card, i) => (
              <article
                key={i}
                style={{ '--d': `${i * 90}ms` } as CSSProperties}
                className="card-surface reveal group overflow-hidden"
              >
                {card.img && (
                  <div className="px-6 pt-8 pb-3 grid place-items-center">
                    <Media
                      src={card.img}
                      alt={pick(lang, card.title)}
                      className="w-full h-[130px] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                )}
                <div className="px-6 pb-8 pt-2">
                  <h3 className="text-[17px] font-semibold tracking-wide text-center">
                    {pick(lang, card.title)}
                  </h3>
                  <div className="mx-auto mt-4 h-px w-10 bg-[var(--brand)]/50 transition-all duration-500 ease-out group-hover:w-16" />
                  <ul className="mt-4 space-y-2.5">
                    {card.points.map((p, j) => (
                      <li key={j} className="flex gap-2.5 text-[13px] leading-relaxed text-[#3c4048]">
                        <span className="mt-[7px] h-[3px] w-[3px] flex-none rounded-full bg-[var(--ink)]" />
                        <span>{pick(lang, p)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (s.layout === 'banner') {
    return (
      <section id={`sec-${s.id}`} className="scroll-mt-[72px]">
        <div className="relative h-[64vh] min-h-[420px] overflow-hidden bg-[var(--night)]">
          <Media src={s.img} alt={pick(lang, s.title)} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1015]/80 via-[#0d1015]/20 to-[#0d1015]/40" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="mx-auto max-w-[1440px] px-6 lg:px-12 pb-12 text-white">
              <SectionText s={s} lang={lang} light />
              {s.caption && pick(lang, s.caption) && (
                <p className="reveal mt-4 text-[12px] tracking-widest text-white/45">
                  {pick(lang, s.caption)}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (s.layout === 'text') {
    return (
      <section id={`sec-${s.id}`} className="scroll-mt-[72px]">
        <div className="mx-auto max-w-[900px] px-6 lg:px-12 py-16 lg:py-24">
          <SectionText s={s} lang={lang} />
        </div>
      </section>
    )
  }

  // split-left：图左文右；split-right：文左图右
  const mediaFirst = s.layout === 'split-left'
  const mediaBlock = (
    <div className="reveal-scale">
      <div className="overflow-hidden rounded-md">
        <Media
          src={s.img}
          alt={pick(lang, s.title)}
          className="w-full h-[320px] lg:h-[480px] object-cover transition-transform duration-1000 ease-out hover:scale-[1.04]"
        />
      </div>
      {s.caption && pick(lang, s.caption) && (
        <p className="mt-3 text-[12px] tracking-widest text-[var(--ink-mute)]">
          {pick(lang, s.caption)}
        </p>
      )}
    </div>
  )
  return (
    <section id={`sec-${s.id}`} className="scroll-mt-[72px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {mediaFirst ? (
          <>
            {mediaBlock}
            <SectionText s={s} lang={lang} />
          </>
        ) : (
          <>
            <div className="order-2 lg:order-1"><SectionText s={s} lang={lang} /></div>
            <div className="order-1 lg:order-2">{mediaBlock}</div>
          </>
        )}
      </div>
    </section>
  )
}
