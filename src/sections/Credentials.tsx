import { useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import Media from '../components/Media'
import { useLang, pick, pickStyle } from '../i18n'
import { useContent } from '../contentStore'

/**
 * 资质、专利与飞行记录
 * 版面参考 TOFF MOBILITY：两列细线网格卡片 + 一张跨行证明卡
 * 缩略图 / ↗ 徽章点击弹出大图（Lightbox），Esc / 遮罩 / 关闭按钮退出
 */
export default function Credentials() {
  const { lang } = useLang()
  const { content } = useContent()
  const C = content.credentials
  const [viewing, setViewing] = useState<{ src: string; title: string } | null>(null)

  return (
    <section className="mx-auto max-w-[1440px] px-6 lg:px-12 py-20 lg:py-28">
      <div className="sec-head reveal">
        <span className="dot" />
        <h3 className="text-[clamp(1.6rem,2.6vw,2.4rem)] font-bold" style={pickStyle(C.title)}>
          {pick(lang, C.title)}
        </h3>
      </div>
      <p className="section-label reveal mt-3" style={pickStyle(C.kicker)}>{pick(lang, C.kicker)}</p>

      <div className="mt-10 grid md:grid-cols-2 gap-x-10">
        {C.items.map((it, i) => (
          <article
            key={i}
            style={{ '--d': `${i * 70}ms` } as CSSProperties}
            className="reveal grid grid-cols-[5.5rem_1fr] gap-5 items-center border-b border-[var(--line)] py-5"
          >
            {/* 缩略图：点击看大图 */}
            <button
              type="button"
              onClick={() => setViewing({ src: it.img, title: pick(lang, it.title) })}
              aria-label={pick(lang, it.title)}
              className="group relative aspect-[3/4] w-[5.5rem] overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--paper-soft)] cursor-zoom-in"
            >
              <Media src={it.img} alt="" className="w-full h-full object-cover" />
              <span className="absolute bottom-1 right-1 grid place-items-center w-6 h-6 rounded-full bg-[var(--brand)] text-white text-[11px] transition-transform duration-300 group-hover:scale-110">
                ↗
              </span>
            </button>

            {/* 文字 */}
            <div className="min-w-0">
              <p className="section-label !mb-0.5 text-[12px]" style={pickStyle(it.kind)}>{pick(lang, it.kind)}</p>
              <h3 className="text-[17px] font-bold leading-snug" style={pickStyle(it.title)}>{pick(lang, it.title)}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--ink-soft)]" style={pickStyle(it.detail)}>
                {pick(lang, it.detail)}
              </p>
              {it.date && (
                <time className="mt-1 block text-[12px] text-[var(--ink-mute)]">{it.date}</time>
              )}
            </div>
          </article>
        ))}

        {/* 跨行证明卡 */}
        <article className="reveal md:col-span-2 grid md:grid-cols-[14rem_1fr] gap-8 items-center border-b border-[var(--line)] py-6">
          <button
            type="button"
            onClick={() => setViewing({ src: C.proof.img, title: pick(lang, C.proof.title) })}
            aria-label={pick(lang, C.proof.title)}
            className="group relative aspect-[2.1] w-full overflow-hidden rounded-[var(--toff-radius)] bg-[var(--paper-soft)] cursor-zoom-in"
          >
            <Media src={C.proof.img} alt="" className="w-full h-full object-cover" />
            <span className="absolute bottom-2 right-2 grid place-items-center w-7 h-7 rounded-full bg-[var(--brand)] text-white text-[12px] transition-transform duration-300 group-hover:scale-110">
              ↗
            </span>
          </button>
          <div>
            <p className="section-label !mb-1" style={pickStyle(C.proof.kind)}>{pick(lang, C.proof.kind)}</p>
            <h3 className="text-[clamp(1.3rem,2vw,1.8rem)] font-bold" style={pickStyle(C.proof.title)}>
              {pick(lang, C.proof.title)}
            </h3>
            <p className="mt-2 text-[14px] leading-[1.85] text-[var(--ink-soft)]" style={pickStyle(C.proof.detail)}>
              {pick(lang, C.proof.detail)}
            </p>
          </div>
        </article>
      </div>

      {/* 大图弹窗 */}
      {viewing &&
        createPortal(
          <div
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 lg:p-10"
            onClick={() => setViewing(null)}
          >
            <button
              type="button"
              aria-label="关闭"
              onClick={() => setViewing(null)}
              className="absolute right-5 top-5 z-10 grid h-10 w-10 place-items-center border border-white/25 text-[22px] leading-none text-white/80 transition hover:bg-white hover:text-black"
            >
              ×
            </button>
            <figure className="max-h-full max-w-[1100px]" onClick={(e) => e.stopPropagation()}>
              <img
                src={viewing.src}
                alt={viewing.title}
                className="max-h-[80vh] w-auto max-w-full object-contain border border-white/15 bg-black"
              />
              <figcaption className="mt-3 text-center text-[12px] tracking-[0.2em] text-white/60">
                {viewing.title}
              </figcaption>
            </figure>
          </div>,
          document.body
        )}
    </section>
  )
}
