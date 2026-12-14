import Media from '../components/Media'
import { Link } from 'react-router'
import { useLang, pick } from '../i18n'
import { useContent } from '../contentStore'

export default function Hero() {
  const { lang } = useLang()
  const { content } = useContent()
  const HERO = content.hero
  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[#0d1015]">
      <div className="absolute inset-0">
        <Media src={HERO.img} alt="Honghu eVTOL" className="w-full h-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1015]/85 via-[#0d1015]/35 to-[#0d1015]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1015]/80 via-transparent to-[#0d1015]/30" />
      </div>

      <div className="absolute right-6 lg:right-14 top-1/2 -translate-y-1/2 hidden md:block">
        <span className="font-num text-white/25 text-[15px] tracking-[0.55em]" style={{ writingMode: 'vertical-rl' }}>
          {pick(lang, HERO.side)}
        </span>
      </div>

      <div className="relative z-10 h-full mx-auto max-w-[1440px] px-6 lg:px-12 flex flex-col justify-center">
        <p className="reveal text-white/60 text-[13px] tracking-[0.4em] mb-8">{HERO.kicker.cn}</p>
        <h1 className="reveal text-white font-medium leading-[1.18] text-[clamp(30px,4.6vw,64px)] max-w-[16em]">
          <span className="flex items-start gap-4">
            <span className="mt-[0.55em] w-[7px] h-[7px] rounded-full bg-white flex-none" />
            <span>
              {pick(lang, HERO.title1)}
              <br />
              {pick(lang, HERO.title2)}
            </span>
          </span>
        </h1>
        <p className="reveal mt-7 text-white/65 text-[15px] lg:text-[17px] leading-relaxed max-w-[34em] tracking-wide">
          {pick(lang, HERO.sub)}
        </p>
        <div className="reveal mt-12">
          <Link to="/product" className="btn-ghost light">
            {pick(lang, HERO.cta)}
            <span className="arr">→</span>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 pb-8 flex items-end justify-between text-white/45 text-[12px] tracking-[0.25em]">
          <span>{pick(lang, HERO.tags)}</span>
          <span className="hidden md:flex items-center gap-3">
            <span className="w-10 h-px bg-white/30" />
            {pick(lang, HERO.cities)}
          </span>
        </div>
      </div>
    </section>
  )
}
