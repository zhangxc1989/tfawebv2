import Media from '../components/Media'
import { Link, useParams } from 'react-router'
import Nav from '../sections/Nav'
import Footer from '../sections/Footer'
import { useReveal } from '../hooks/useReveal'
import { useLang, pick } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useContent } from '../contentStore'

export default function NewsDetail() {
  usePageMeta()
  useReveal()
  const { lang } = useLang()
  const { id } = useParams()
  const { content } = useContent()
  const NEWS = content.news
  const UI = content.ui
  const news = NEWS.find((n) => n.id === id)

  if (!news) {
    return (
      <main className="min-h-screen">
        <Nav />
        <div className="pt-[160px] pb-32 text-center">
          <p className="text-[#4b4f57]">404</p>
          <Link to="/news" className="btn-ghost mt-6 inline-flex">{pick(lang, UI.backNews)}</Link>
        </div>
        <Footer />
      </main>
    )
  }

  const idx = NEWS.indexOf(news)
  const prev = NEWS[(idx + NEWS.length - 1) % NEWS.length]
  const next = NEWS[(idx + 1) % NEWS.length]

  return (
    <main className="min-h-screen">
      <Nav />
      <article className="mx-auto max-w-[880px] px-6 pt-[150px] lg:pt-[180px] pb-20">
        <p className="reveal font-num text-[13px] tracking-[0.2em] text-[#4b4f57]">
          {news.date}
          <span className="ml-3 text-[#2749e1]">{pick(lang, news.tag)}</span>
        </p>
        <h1 className="reveal mt-5 text-[26px] lg:text-[40px] font-bold leading-[1.3] tracking-tight">
          {pick(lang, news.title)}
        </h1>

        {news.img && (
          <div className="reveal mt-10 overflow-hidden">
            <Media src={news.img} alt={pick(lang, news.title)} className="w-full object-cover" />
          </div>
        )}

        <div className="mt-10 space-y-7">
          {news.body.map((p, i) => (
            <p key={i} className="reveal text-[15.5px] lg:text-[17px] leading-[2] text-[#14161a]/85">
              {pick(lang, p)}
            </p>
          ))}
        </div>

        <div className="hairline my-12" />

        <div className="grid md:grid-cols-2 gap-6">
          <Link to={`/news/${prev.id}`} className="reveal group border border-black/10 p-6 hover:border-[#14161a] transition-colors">
            <p className="text-[12px] tracking-[0.25em] text-[#4b4f57]">← {prev.date}</p>
            <p className="mt-3 text-[14.5px] font-medium leading-snug group-hover:text-[#2749e1] transition-colors line-clamp-2">{pick(lang, prev.title)}</p>
          </Link>
          <Link to={`/news/${next.id}`} className="reveal group border border-black/10 p-6 text-right hover:border-[#14161a] transition-colors">
            <p className="text-[12px] tracking-[0.25em] text-[#4b4f57]">{next.date} →</p>
            <p className="mt-3 text-[14.5px] font-medium leading-snug group-hover:text-[#2749e1] transition-colors line-clamp-2">{pick(lang, next.title)}</p>
          </Link>
        </div>

        <div className="mt-12 text-center">
          <Link to="/news" className="btn-ghost">
            {pick(lang, UI.backNews)}
            <span className="arr">→</span>
          </Link>
        </div>
      </article>
      <Footer />
    </main>
  )
}
