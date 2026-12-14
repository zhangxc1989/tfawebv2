import Nav from '../sections/Nav'
import Footer from '../sections/Footer'
import PageHero from '../components/PageHero'
import { useReveal } from '../hooks/useReveal'
import { useLang, pick } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useContent } from '../contentStore'

export default function Downloads() {
  usePageMeta()
  useReveal()
  const { lang } = useLang()
  const { content } = useContent()
  const DOWNLOADS = content.downloads.list
  const UI = content.ui

  return (
    <main className="min-h-screen">
      <Nav />
      <PageHero
        watermark="D"
        kicker={pick(lang, content.downloads.heroKicker)}
        title={content.downloads.heroTitle}
        desc={content.downloads.heroDesc}
      />

      <section className="mx-auto max-w-[1440px] px-6 lg:px-12 pb-24">
        <div className="grid md:grid-cols-3 gap-6">
          {DOWNLOADS.map((d, i) => (
            <div key={i} className="reveal border border-black/10 p-8 flex flex-col hover:border-[#14161a] transition-colors">
              <span className="font-num text-[13px] tracking-[0.3em] text-[#4b4f57]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-5 text-[19px] lg:text-[21px] font-semibold tracking-wide">{pick(lang, d.title)}</h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-[#4b4f57] flex-1">{pick(lang, d.desc)}</p>
              <a
                href={`mailto:${content.downloads.mail}?subject=${encodeURIComponent(pick(lang, d.title))}`}
                className="btn-ghost mt-8 self-start"
              >
                {pick(lang, UI.getFile)}
                <span className="arr">→</span>
              </a>
            </div>
          ))}
        </div>
        <p className="reveal mt-10 text-[12.5px] tracking-wider text-[#4b4f57]/70">
          {pick(lang, content.downloads.note)}
        </p>
      </section>

      <Footer />
    </main>
  )
}
