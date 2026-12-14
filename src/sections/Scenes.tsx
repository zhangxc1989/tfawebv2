import { useState } from 'react'
import Media from '../components/Media'
import VideoModal from '../components/VideoModal'
import { useLang, pick } from '../i18n'
import { useContent } from '../contentStore'
import type { Bi, SiteContent } from '../content'

/** 四大应用场景：默认载人型，货运页可传入 cargoScenes 覆盖 */
export default function Scenes({
  withId = false,
  showDesc = false,
  data,
  title,
}: {
  withId?: boolean
  showDesc?: boolean
  data?: SiteContent['scenes']
  title?: Bi
}) {
  const { lang } = useLang()
  const { content } = useContent()
  const SRC = data ?? content.scenes
  const SCENES = SRC.list
  const NAV = content.nav
  const [playing, setPlaying] = useState<string | null>(null)
  return (
    <div id={withId ? 'scenes' : undefined} className="mx-auto max-w-[1440px] px-6 lg:px-12 py-20 lg:py-28 scroll-mt-[72px]">
      <div className="flex items-end justify-between flex-wrap gap-6">
        <div>
          <div className="sec-head reveal">
            <span className="dot" />
            <h3 className="text-[26px] lg:text-[34px] font-semibold tracking-wide">
              {pick(lang, title ?? NAV.sub.scenes)}
            </h3>
          </div>
          <p className="reveal mt-3 text-[13px] tracking-[0.35em] text-[#4b4f57]">{pick(lang, SRC.kicker)}</p>
        </div>
        <p className="reveal max-w-[30em] text-[14px] leading-relaxed text-[#4b4f57]">
          {pick(lang, SRC.intro)}
        </p>
      </div>

      {/* 四大应用场景并列一排（移动 1 列 → 平板 2 列 → 桌面 4 列） */}
      <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {SCENES.map((s) => (
          <div key={s.name.cn} className="scene-card reveal aspect-[16/9]">
            <Media src={s.img} alt={pick(lang, s.name)} />
            <div className="veil" />
            <div className="absolute left-6 lg:left-8 bottom-6 right-6 text-white">
              <p className="text-[11px] tracking-[0.35em] text-white/65 mb-2">{s.en.en}</p>
              <p className="text-[20px] lg:text-[24px] font-medium tracking-wider">{pick(lang, s.name)}</p>
              {showDesc && (
                <p className="mt-2 text-[13px] leading-relaxed text-white/70 max-w-[32em]">{pick(lang, s.desc)}</p>
              )}
            </div>
            {s.video && (
              <button
                type="button"
                onClick={() => setPlaying(s.video!)}
                aria-label={lang === 'cn' ? '观看场景视频' : 'Watch scene video'}
                className="group/play absolute top-3 right-3 inline-flex items-center gap-2 border border-white/70 bg-black/25 px-3 py-1.5 text-[11px] tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black"
              >
                {lang === 'cn' ? '点击观看' : 'WATCH VIDEO'}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover/play:scale-110">
                  <circle cx="12" cy="12" r="10.5" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M10 8.5v7l6-3.5z" fill="currentColor" />
                </svg>
              </button>
            )}
          </div>
        ))}
      </div>
      {playing && <VideoModal src={playing} onClose={() => setPlaying(null)} />}
    </div>
  )
}
