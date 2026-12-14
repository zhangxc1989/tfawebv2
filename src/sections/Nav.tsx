import { useEffect, useState, type CSSProperties } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useLang, pick, type Lang } from '../i18n'
import { useContent } from '../contentStore'

/** 中英文切换（抽为顶层组件，避免渲染期创建组件导致 HMR 失效） */
function LangSwitch({
  lang,
  setLang,
  compact = false,
}: {
  lang: Lang
  setLang: (l: Lang) => void
  compact?: boolean
}) {
  return (
    <div
      className={`flex items-center gap-2 ${compact ? 'text-[13px]' : 'text-[12.5px]'} tracking-widest font-semibold`}
    >
      <button
        type="button"
        onClick={() => setLang('cn')}
        aria-pressed={lang === 'cn'}
        className={`transition-colors ${
          lang === 'cn' ? 'text-[var(--mint)]' : 'text-white/55 hover:text-white'
        }`}
      >
        CN
      </button>
      <span className="text-white/30">/</span>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`transition-colors ${
          lang === 'en' ? 'text-[var(--mint)]' : 'text-white/55 hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  )
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const { lang, setLang } = useLang()
  const { pathname } = useLocation()
  const { content } = useContent()
  const NAV = content.nav
  const UI = content.ui

  // 路由变化时收起移动端菜单
  useEffect(() => { setOpen(false); setDropOpen(false) }, [pathname, lang])

  // 移动端抽屉展开时锁定背景滚动
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Esc 关闭抽屉
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // 与后台产品中心层级一致：产品概述（载人 / 载货入口在产品页内切换） + 核心设计特点
  const subItems = [
    { t: NAV.sub.overview, to: '/product#overview' },
    { t: NAV.sub.features, to: '/product#features' },
  ]

  const productActive = pathname.startsWith('/product')
  const linkCls = ({ isActive }: { isActive: boolean }) => `nav-link ${isActive ? 'active' : ''}`

  const mainLinks = [
    { to: '/', label: pick(lang, NAV.home) },
    { to: '/product', label: pick(lang, NAV.product) },
    { to: '/technology', label: pick(lang, NAV.tech) },
    { to: '/about', label: pick(lang, NAV.about) },
    { to: '/news', label: pick(lang, NAV.news) },
    { to: '/downloads', label: pick(lang, NAV.downloads) },
    { to: '/contact', label: pick(lang, NAV.contact) },
  ]

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--night)] text-white border-b border-white/10">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 flex items-center justify-between h-[72px] lg:h-[78px]">
          <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="返回首页">
            <img
              src={content.site.logoWhite}
              alt="华羽先翔 TransFuture Aviation"
              className="h-[26px] lg:h-[30px] w-auto"
            />
          </Link>

          {/* 桌面端导航 */}
          <nav className="hidden lg:flex items-center gap-6 text-[14px] font-semibold" aria-label="主导航">
            <NavLink to="/" end className={linkCls}>{pick(lang, NAV.home)}</NavLink>

            {/* 产品中心：下拉子菜单（鼠标/键盘均可触发） */}
            <div
              className="relative"
              onMouseEnter={() => setDropOpen(true)}
              onMouseLeave={() => setDropOpen(false)}
              onFocus={() => setDropOpen(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) setDropOpen(false)
              }}
            >
              <NavLink
                to="/product"
                className={({ isActive }) =>
                  `nav-link flex items-center gap-1 ${isActive || productActive ? 'active' : ''}`
                }
                aria-expanded={dropOpen}
              >
                {pick(lang, NAV.product)}
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-300 ${dropOpen ? 'rotate-180' : ''}`}
                />
              </NavLink>
              <div
                className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 transition-all duration-300 ease-out ${
                  dropOpen
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 -translate-y-1 pointer-events-none'
                }`}
              >
                <div className="min-w-[240px] rounded-none border-0 bg-[rgba(12,15,20,0.78)] p-0 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.55)] backdrop-blur-xl">
                  {subItems.map((s) => (
                    <Link
                      key={s.to}
                      to={s.to}
                      className="flex items-center gap-2.5 rounded-none px-4 py-2.5 text-[13.5px] transition-colors hover:bg-white/10 hover:text-[var(--mint)]"
                    >
                      <span className="h-[3px] w-[3px] rounded-full bg-[var(--mint)]" />
                      {pick(lang, s.t)}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <NavLink to="/technology" className={linkCls}>{pick(lang, NAV.tech)}</NavLink>
            <NavLink to="/about" className={linkCls}>{pick(lang, NAV.about)}</NavLink>
            <NavLink to="/news" className={linkCls}>{pick(lang, NAV.news)}</NavLink>
            <NavLink to="/downloads" className={linkCls}>{pick(lang, NAV.downloads)}</NavLink>
          </nav>

          <div className="hidden lg:flex items-center gap-5">
            <LangSwitch lang={lang} setLang={setLang} />
            <Link to="/contact" className="btn-solid !px-6 !py-2.5 !text-[13px]">
              {pick(lang, NAV.contact)}
              <span className="arr">→</span>
            </Link>
          </div>

          {/* 移动端按钮 */}
          <button
            type="button"
            className="lg:hidden grid place-items-center w-10 h-10 -mr-2 text-white"
            onClick={() => setOpen(!open)}
            aria-label={open ? '关闭菜单' : '打开菜单'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* 移动端抽屉 */}
      <div
        id="mobile-menu"
        className={`lg:hidden fixed inset-0 z-40 transition-[opacity,visibility] duration-500 ${
          open ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div
          className="absolute inset-0 bg-[var(--night)]/55 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
        <nav
          aria-label="移动端导航"
          className={`absolute right-0 top-0 bottom-0 w-[86%] max-w-[380px] bg-[var(--night)] text-white px-7 pt-[92px] pb-10 overflow-y-auto transition-transform duration-500 ease-out ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col">
            {mainLinks.map((it, i) => (
              <Link
                key={it.to}
                to={it.to}
                onClick={() => setOpen(false)}
                style={{ '--d': `${i * 45}ms` } as CSSProperties}
                className={`reveal ${open ? 'in' : ''} flex items-center justify-between py-4 border-b border-white/12 text-[16px] tracking-wide transition-colors hover:text-[var(--mint)]`}
              >
                {it.label}
                <span className="text-[13px] text-white/45">→</span>
              </Link>
            ))}
          </div>

          <div className="mt-8 space-y-3">
            <p className="text-[11px] tracking-[0.28em] text-white/45">
              {pick(lang, NAV.sub.overview)}
            </p>
            {subItems.map((s) => (
              <Link
                key={s.to}
                to={s.to}
                onClick={() => setOpen(false)}
                className="block py-2 pl-4 text-[13.5px] text-white/70 transition-all border-l border-white/15 hover:text-[var(--mint)] hover:border-[var(--mint)]"
              >
                {pick(lang, s.t)}
              </Link>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between">
            <LangSwitch lang={lang} setLang={setLang} compact />
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="btn-solid !px-6 !py-2.5 !text-[13px]"
            >
              {pick(lang, UI.contactUs)}
            </Link>
          </div>
        </nav>
      </div>
    </>
  )
}
