import Media from '../components/Media'
import Nav from '../sections/Nav'
import Footer from '../sections/Footer'
import PageHero from '../components/PageHero'
import Investors from '../sections/Investors'
import { useReveal } from '../hooks/useReveal'
import { useLang, pick } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useContent } from '../contentStore'

export default function About() {
  usePageMeta()
  useReveal()
  const { lang } = useLang()
  const { content } = useContent()
  const ABOUT = content.about
  const milestones = ABOUT.milestones

  return (
    <main className="min-h-screen">
      <Nav />
      <PageHero
        watermark="A"
        kicker={pick(lang, ABOUT.heroKicker)}
        title={ABOUT.heroTitle}
      />

      {/* 企业介绍 */}
      <section className="mx-auto max-w-[1440px] px-6 lg:px-12 pb-16 lg:pb-24">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12">
          <div>
            <div className="sec-head reveal">
              <span className="dot" />
              <h3 className="text-[24px] lg:text-[30px] font-semibold tracking-wide">
                {pick(lang, ABOUT.introTitle)}
              </h3>
            </div>
            <p className="reveal mt-3 text-[13px] tracking-[0.35em] text-[#4b4f57]">{pick(lang, ABOUT.introKicker)}</p>
          </div>
          <div className="space-y-6">
            {ABOUT.intro.map((p, i) => (
              <p key={i} className="reveal text-[15px] lg:text-[16.5px] leading-[1.95] text-[#14161a]/85">
                {pick(lang, p)}
              </p>
            ))}
            <div className="reveal grid grid-cols-3 gap-4 pt-4">
              {ABOUT.cities.map((c, i) => (
                <div key={i} className="border-t-2 border-[#14161a] pt-4">
                  <p className="text-[14px] lg:text-[15px] font-medium tracking-wide">{pick(lang, c)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 研发团队背景 */}
      <section className="bg-[#0d1015] text-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="sec-head dark reveal">
              <span className="dot" />
              <h3 className="text-[24px] lg:text-[30px] font-semibold tracking-wide">
                {pick(lang, ABOUT.teamTitle)}
              </h3>
            </div>
            <p className="reveal mt-3 text-[13px] tracking-[0.35em] text-white/45">{pick(lang, ABOUT.teamKicker)}</p>
            <p className="reveal mt-8 text-[14.5px] lg:text-[16px] leading-[2] text-white/75">
              {pick(lang, ABOUT.team)}
            </p>
            <p className="reveal mt-6 text-[13px] tracking-[0.2em] text-white/45">
              {pick(lang, ABOUT.teamTags)}
            </p>
          </div>
          <figure className="reveal">
            <Media src={ABOUT.teamImg} alt={pick(lang, ABOUT.teamCaption)} className="w-full object-cover" />
            <figcaption className="mt-4 text-[12.5px] tracking-[0.15em] text-white/45">
              {pick(lang, ABOUT.teamCaption)}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 发展里程碑时间轴 */}
      <section className="mx-auto max-w-[1440px] px-6 lg:px-12 py-20 lg:py-28">
        <div className="sec-head reveal">
          <span className="dot" />
          <h3 className="text-[24px] lg:text-[30px] font-semibold tracking-wide">
            {pick(lang, ABOUT.msTitle)}
          </h3>
        </div>
        <p className="reveal mt-3 text-[13px] tracking-[0.35em] text-[#4b4f57]">{pick(lang, ABOUT.msKicker)}</p>

        <div className="mt-14 relative">
          <div className="absolute left-[7px] md:left-1/2 top-0 bottom-0 w-px bg-black/10 md:-translate-x-1/2" />
          <div className="space-y-12">
            {milestones.map((m, i) => (
              <div
                key={i}
                className="reveal relative pl-10 md:pl-0 md:grid md:grid-cols-2 md:gap-16"
              >
                <span className="absolute left-0 md:left-1/2 top-[6px] w-[15px] h-[15px] rounded-full border-2 border-[#14161a] bg-[#f4f3ee] md:-translate-x-1/2" />
                <div className={i % 2 === 0 ? 'md:col-start-1 md:text-right' : 'md:col-start-2 md:text-left'}>
                  <p className="font-num text-[26px] lg:text-[34px] font-semibold leading-none text-[#2749e1]">
                    {m.year}
                  </p>
                  <h4 className="mt-3 text-[17px] lg:text-[19px] font-semibold tracking-wide">{pick(lang, m.title)}</h4>
                  <p className="mt-2 text-[13.5px] lg:text-[14.5px] leading-relaxed text-[#4b4f57] max-w-[420px] inline-block">
                    {pick(lang, m.desc)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 投资机构展示 */}
      <div className="border-t border-black/10">
        <Investors />
      </div>

      <Footer />
    </main>
  )
}
