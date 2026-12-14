import { Link } from 'react-router'
import { useLang, pick } from '../i18n'
import { useContent } from '../contentStore'

export default function Footer() {
  const { lang } = useLang()
  const { content } = useContent()
  const NAV = content.nav
  const CONTACT = content.contact
  const UI = content.ui
  const SOCIAL = content.social
  return (
    <footer className="bg-[#0d1015] text-white">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 pt-16 lg:pt-24 pb-10">
        <div className="grid lg:grid-cols-[1.3fr_1fr_0.9fr_auto] gap-12">
          <div>
            <img src={content.site.logoWhite} alt="TransFuture Aviation" className="h-[38px] w-auto" />
            <p className="mt-6 text-[15px] leading-relaxed text-white/70 max-w-[380px]">
              {pick(lang, UI.footerSlogan)}
            </p>
            <div className="mt-6 space-y-2 text-[13px] text-white/50">
              {CONTACT.addresses.map((a, i) => (
                <p key={i}>{pick(lang, a)}</p>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-[12px] tracking-[0.25em] text-white/45 mb-5">{pick(lang, UI.contactUs)}</h5>
            <ul className="space-y-3 text-[14px]">
              {CONTACT.emails.map((e, i) => (
                <li key={i} className="flex flex-col">
                  <span className="text-[11px] tracking-widest text-white/40">{pick(lang, e.label)}</span>
                  <a href={`mailto:${e.mail}`} className="hover:text-white/80 transition-colors">{e.mail}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-[12px] tracking-[0.25em] text-white/45 mb-5">{pick(lang, UI.quickNav)}</h5>
            <ul className="space-y-3 text-[14px]">
              <li><Link className="hover:text-white/80 transition-colors" to="/">{pick(lang, NAV.home)}</Link></li>
              <li><Link className="hover:text-white/80 transition-colors" to="/product">{pick(lang, NAV.product)}</Link></li>
              <li><Link className="hover:text-white/80 transition-colors" to="/technology">{pick(lang, NAV.tech)}</Link></li>
              <li><Link className="hover:text-white/80 transition-colors" to="/about">{pick(lang, NAV.about)}</Link></li>
              <li><Link className="hover:text-white/80 transition-colors" to="/news">{pick(lang, NAV.news)}</Link></li>
              <li><Link className="hover:text-white/80 transition-colors" to="/downloads">{pick(lang, NAV.downloads)}</Link></li>
              <li><Link className="hover:text-white/80 transition-colors" to="/contact">{pick(lang, NAV.contact)}</Link></li>
            </ul>
          </div>

          {/* 社媒二维码：后台可增删、上传二维码图片；未上传时显示占位框预留位置 */}
          <div>
            <h5 className="text-[12px] tracking-[0.25em] text-white/45 mb-5">{pick(lang, SOCIAL.title)}</h5>
            <div className="flex flex-wrap gap-6">
              {SOCIAL.list.map((s, i) => (
                <div key={i} className="w-[128px]">
                  {s.img ? (
                    <div className="rounded-lg bg-white p-2">
                      <img src={s.img} alt={pick(lang, s.name)} className="h-[112px] w-[112px] object-contain" />
                    </div>
                  ) : (
                    <div className="grid h-[128px] w-[128px] place-items-center rounded-lg border border-dashed border-white/25 text-[11px] tracking-wider text-white/30">
                      {lang === 'cn' ? '二维码待上传' : 'QR TBD'}
                    </div>
                  )}
                  <p className="mt-3 text-[12.5px] leading-snug text-white/80">{pick(lang, s.name)}</p>
                  {pick(lang, s.sub) && <p className="mt-1 text-[11.5px] text-white/40">{pick(lang, s.sub)}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hairline mt-14 mb-6 opacity-40" style={{ background: 'rgba(255,255,255,0.14)' }} />
        <div className="flex flex-col md:flex-row justify-between gap-3 text-[12px] text-white/40">
          <p>
            {pick(lang, UI.copyright)}
            <a href="https://beian.miit.gov.cn" target="_blank" rel="noreferrer" className="ml-4 hover:text-white/70">
              {pick(lang, UI.icp)}
            </a>
          </p>
          <p className="tracking-[0.25em]">
            TRANSFUTURE AVIATION
            <Link to="/admin" className="ml-4 tracking-normal text-white/25 hover:text-white/60 transition-colors">
              {pick(lang, UI.adminLink)}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
