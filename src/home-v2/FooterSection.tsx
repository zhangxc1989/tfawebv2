import { Link } from 'react-router'
import { useLang, pick } from '../i18n'
import { useContent } from '../contentStore'
import { footerContactGroups, footerSocialPlatforms, sitePages } from './config'

/** 页脚：社交二维码切换 + 导航 + 联系方式，逐项对齐同事 SiteFooter.astro */
export default function FooterSection() {
  const { lang } = useLang()
  const { content } = useContent()
  return (
    <footer className="site-footer" data-site-footer>
      <div className="site-footer__inner">
        <div className="site-footer__company">
          <h2>长沙华羽先翔航空科技有限公司</h2>
          <p>以科技重构飞行，以飞行连接世界。</p>
          <div className="site-footer__social" role="radiogroup" aria-label="官方社交平台二维码">
            {footerSocialPlatforms.map((s, i) => (
              <label className="site-footer__social-option" key={s.id}>
                <input type="radio" name="footer-social" value={s.id} defaultChecked={i === 0} aria-label={s.name} />
                <img className="site-footer__social-icon" src={s.logo} width={24} height={24} alt="" loading="lazy" />
                <img className="site-footer__social-qr" src={s.qr} alt={`${s.name}二维码`} loading="lazy" />
                <span className="site-footer__social-caption" aria-hidden="true">{s.name}</span>
              </label>
            ))}
          </div>
        </div>

        <nav className="site-footer__nav" aria-label="页脚导航">
          <h2 className="site-footer__heading">导航</h2>
          <ul className="site-footer__links">
            {sitePages.map((p) => (
              <li key={p.path}>
                <Link className="link-underline" to={p.path} data-route-link>{p.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="site-footer__products" aria-label="页脚产品">
          <h2 className="site-footer__heading">产品</h2>
          <ul className="site-footer__links">
            <li><Link className="link-underline" to="/product" data-route-link>鸿鹄系列 eVTOL</Link></li>
          </ul>
        </nav>

        <div className="site-footer__contact">
          <h2 className="site-footer__heading">联系我们</h2>
          <address>
            <dl className="site-footer__contact-groups">
              {footerContactGroups.map((g) => (
                <div className="site-footer__contact-group" key={g.label}>
                  <dt>{g.label}：</dt>
                  {g.entries.map((entry) => (
                    <dd key={entry}>
                      <span className="site-footer__contact-icon material-symbols-outlined" aria-hidden="true">{g.icon}</span>
                      {g.icon === 'mail' ? <a href={`mailto:${entry}`}>{entry}</a> : <span>{entry}</span>}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          </address>
        </div>

        <div className="site-footer__identity">
          <Link className="site-footer__brand" to="/" data-route-link>
            <img src="/home-v2/footer-huayu-logo.svg" width={96} height={104} alt="华羽先翔" loading="lazy" />
          </Link>
          <small>©2024 长沙华羽先翔航空科技有限公司 版权所有</small>
          <Link className="site-footer__admin" to="/admin" data-route-link>
            {pick(lang, content.ui.adminLink)}
          </Link>
        </div>
      </div>
    </footer>
  )
}
