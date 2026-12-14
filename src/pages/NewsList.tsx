import Media from '../components/Media'
import { Link } from 'react-router'
import Nav from '../sections/Nav'
import Footer from '../sections/Footer'
import PageHero from '../components/PageHero'
import { useReveal } from '../hooks/useReveal'
import { useLang, pick } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useContent } from '../contentStore'

export default function NewsList() {
  usePageMeta()
  useReveal()
  const { lang } = useLang()
  const { content } = useContent()
  const NEWS = content.news
  const UI = content.ui

  return (
    <main className="min-h-screen">
      <Nav />
      <PageHero
        watermark="N"
        kicker={pick(lang, content.newsPage.heroKicker)}
        title={content.newsPage.heroTitle}
        desc={content.newsPage.heroDesc}
      />

      <section className="mx-auto max-w-[1440px] px-6 lg:px-12 pb-24">
        {/* 头条 */}
        <Link to={`/news/${NEWS[0].id}`} className="reveal group grid lg:grid-cols-2 gap-8 items-center border-t-2 border-[#14161a] pt-10">
          <div className="overflow-hidden">
            <Media
              src={NEWS[0].img}
              alt={pick(lang, NEWS[0].title)}
              className="w-full aspect-[16/10] object-cover group-hover:scale-[1.03] transition-transform duration-700"
            />
          </div>
          <div>
            <p className="font-num text-[13px] tracking-[0.2em] text-[#4b4f57]">
              {NEWS[0].date}
              <span className="ml-3 text-[#2749e1]">{pick(lang, NEWS[0].tag)}</span>
            </p>
            <h2 className="mt-4 text-[22px] lg:text-[28px] font-semibold leading-snug group-hover:text-[#2749e1] transition-colors">
              {pick(lang, NEWS[0].title)}
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-[#4b4f57]">{pick(lang, NEWS[0].excerpt)}</p>
            <span className="mt-6 inline-block text-[12px] tracking-[0.2em] text-[#4b4f57]/70 group-hover:text-[#14161a] transition-colors">
              {pick(lang, UI.readMore)} →
            </span>
          </div>
        </Link>

        {/* 其余新闻 */}
        <div className="mt-14 grid md:grid-cols-2 gap-x-10 gap-y-12">
          {NEWS.slice(1).map((n) => (
            <Link key={n.id} to={`/news/${n.id}`} className="reveal group border-t-2 border-[#14161a] pt-6 block">
              <p className="font-num text-[13px] tracking-[0.2em] text-[#4b4f57]">
                {n.date}
                <span className="ml-3 text-[#2749e1]">{pick(lang, n.tag)}</span>
              </p>
              <h4 className="mt-4 text-[17px] lg:text-[19px] font-semibold leading-snug group-hover:text-[#2749e1] transition-colors">
                {pick(lang, n.title)}
              </h4>
              <p className="mt-3 text-[13.5px] leading-relaxed text-[#4b4f57]">{pick(lang, n.excerpt)}</p>
              <span className="mt-4 inline-block text-[12px] tracking-[0.2em] text-[#4b4f57]/60 group-hover:text-[#14161a] transition-colors">
                {pick(lang, UI.readMore)} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
