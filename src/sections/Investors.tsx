import type { CSSProperties } from 'react'
import { useLang, pick } from '../i18n'
import { useContent } from '../contentStore'

/** 投资机构展示（logo 默认灰度，悬停恢复原色） */
export default function Investors() {
  const { lang } = useLang()
  const { content } = useContent()
  const INVESTORS = content.investors.list
  return (
    <section className="relative overflow-hidden border-t border-[var(--line)] bg-[var(--paper)]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16 lg:py-24">
        <div className="sec-head reveal justify-center">
          <span className="dot" />
          <h3 className="text-[15px] font-semibold tracking-[0.3em] text-[#4b4f57]">
            {pick(lang, content.investors.title)}
          </h3>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
          {INVESTORS.map((inv, i) => (
            <div
              key={inv.img}
              style={{ '--d': `${i * 60}ms` } as CSSProperties}
              className="inv-card reveal card-surface group flex flex-col items-center gap-3.5 px-4 py-7"
            >
              <div className="h-[46px] flex items-center justify-center">
                <img
                  src={inv.img}
                  alt={pick(lang, inv.name)}
                  loading="lazy"
                  decoding="async"
                  className="inv-logo max-h-[46px] w-auto object-contain"
                />
              </div>
              <span className="text-[11px] tracking-widest text-[var(--ink-mute)] text-center">
                {pick(lang, inv.name)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
