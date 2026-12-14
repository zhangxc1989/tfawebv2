import type { Bi } from '../i18n'
import { useLang, pick, pickStyle } from '../i18n'
import { Link } from 'react-router'

/** 内页页头：大标题 + 英文小标 + 水印字母 */
export default function PageHero({
  title,
  kicker,
  watermark,
  desc,
  crumb,
}: {
  title: Bi
  kicker: string
  watermark: string
  desc?: Bi
  /** 面包屑父级名称，一般为当前一级栏目 */
  crumb?: string
}) {
  const { lang } = useLang()
  return (
    <section className="relative pt-[128px] lg:pt-[168px] pb-12 lg:pb-16 overflow-hidden">
      <span className="watermark">{watermark}</span>
      {/* 右上角装饰：同心圆，呼应雷达/倾转倾结构 */}
      <span className="pointer-events-none absolute right-[-80px] top-8 hidden lg:block">
        <span className="block h-[280px] w-[280px] rounded-full border border-black/[0.07]" />
        <span className="absolute inset-[38px] block rounded-full border border-black/[0.05]" />
        <span className="absolute inset-[76px] block rounded-full border border-black/[0.04]" />
      </span>

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        {crumb && (
          <nav aria-label="面包屑" className="reveal mb-6 flex items-center gap-2 text-[12px] tracking-wider text-[var(--ink-mute)]">
            <Link to="/" className="hover:text-[var(--brand)] transition-colors">
              {pick(lang, { cn: '首页', en: 'Home' })}
            </Link>
            <span className="opacity-40">/</span>
            <span className="text-[var(--ink-soft)]">{crumb}</span>
          </nav>
        )}

        <div className="sec-head reveal">
          <span className="dot" />
          <span className="text-[13px] font-semibold tracking-[0.3em] text-[var(--ink-soft)]">
            {kicker}
          </span>
        </div>
        <h1 className="reveal mt-6 text-[34px] lg:text-[58px] font-bold leading-[1.14] tracking-tight max-w-[900px]" style={pickStyle(title)}>
          {pick(lang, title)}
        </h1>
        {desc && (
          <p className="reveal mt-6 text-[15px] lg:text-[17.5px] leading-[1.95] text-[var(--ink-soft)] max-w-[760px]" style={pickStyle(desc)}>
            {pick(lang, desc)}
          </p>
        )}
        <div className="reveal mt-10 h-px w-full bg-gradient-to-r from-[var(--ink)]/25 via-black/[0.12] to-transparent" />
      </div>
    </section>
  )
}
