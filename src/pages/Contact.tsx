import { useState } from 'react'
import Nav from '../sections/Nav'
import Footer from '../sections/Footer'
import PageHero from '../components/PageHero'
import { useReveal } from '../hooks/useReveal'
import { useLang, pick } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useContent } from '../contentStore'

export default function Contact() {
  usePageMeta()
  useReveal()
  const { lang } = useLang()
  const [form, setForm] = useState({ name: '', org: '', phone: '', email: '', type: 0, msg: '' })
  const [sent, setSent] = useState(false)
  const { content } = useContent()
  const CONTACT = content.contact
  const F = content.contact.form

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: k === 'type' ? Number(e.target.value) : e.target.value })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = `[${pick(lang, F.subject)}] ${form.name} · ${form.org}`
    const body = [
      `${pick(lang, F.name)}: ${form.name}`,
      `${pick(lang, F.org)}: ${form.org}`,
      `${pick(lang, F.phone)}: ${form.phone}`,
      `${pick(lang, F.email)}: ${form.email}`,
      `${pick(lang, F.type)}: ${pick(lang, F.types[form.type])}`,
      '',
      form.msg,
    ].join('\n')
    window.location.href = `mailto:${content.contact.mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const inputCls =
    'w-full bg-transparent border border-black/15 px-4 py-3 text-[14.5px] outline-none focus:border-[#14161a] transition-colors placeholder:text-[#4b4f57]/50'

  return (
    <main className="min-h-screen">
      <Nav />
      <PageHero
        watermark="C"
        kicker={pick(lang, CONTACT.heroKicker)}
        title={CONTACT.heroTitle}
        desc={CONTACT.heroDesc}
      />

      <section className="mx-auto max-w-[1440px] px-6 lg:px-12 pb-24 grid lg:grid-cols-[1.2fr_1fr] gap-14">
        {/* 商务合作咨询表单 */}
        <div className="reveal">
          <div className="sec-head">
            <span className="dot" />
            <h3 className="text-[22px] lg:text-[26px] font-semibold tracking-wide">{pick(lang, F.title)}</h3>
          </div>
          <form onSubmit={submit} className="mt-8 grid md:grid-cols-2 gap-5">
            <input required className={inputCls} placeholder={pick(lang, F.name)} value={form.name} onChange={set('name')} />
            <input required className={inputCls} placeholder={pick(lang, F.org)} value={form.org} onChange={set('org')} />
            <input className={inputCls} placeholder={pick(lang, F.phone)} value={form.phone} onChange={set('phone')} />
            <input required type="email" className={inputCls} placeholder={pick(lang, F.email)} value={form.email} onChange={set('email')} />
            <select className={`${inputCls} md:col-span-2`} value={form.type} onChange={set('type')}>
              {F.types.map((t, i) => (
                <option key={i} value={i}>{pick(lang, t)}</option>
              ))}
            </select>
            <textarea required rows={5} className={`${inputCls} md:col-span-2 resize-none`} placeholder={pick(lang, F.msg)} value={form.msg} onChange={set('msg')} />
            <div className="md:col-span-2 flex flex-wrap items-center gap-5">
              <button type="submit" className="btn-ghost">
                {pick(lang, F.submit)}
                <span className="arr">→</span>
              </button>
              {sent && <span className="text-[13px] text-[#2749e1]">{pick(lang, F.sent)}</span>}
            </div>
            <p className="md:col-span-2 text-[12px] leading-relaxed text-[#4b4f57]/70">{pick(lang, F.note)}</p>
          </form>
        </div>

        {/* 地址与邮箱 */}
        <div>
          <div className="reveal">
            <h4 className="text-[13px] tracking-[0.25em] text-[#4b4f57] mb-5">{pick(lang, content.ui.addrLabel)}</h4>
            <div className="space-y-5">
              {CONTACT.addresses.map((a, i) => (
                <p key={i} className="text-[14.5px] leading-relaxed border-l-2 border-[#14161a] pl-4">
                  {pick(lang, a)}
                </p>
              ))}
            </div>
          </div>

          <div className="reveal mt-12">
            <h4 className="text-[13px] tracking-[0.25em] text-[#4b4f57] mb-5">{pick(lang, content.ui.contactUs)}</h4>
            <ul className="space-y-4">
              {CONTACT.emails.map((e, i) => (
                <li key={i} className="flex flex-col border-b border-black/10 pb-4">
                  <span className="text-[11px] tracking-widest text-[#4b4f57]/70">{pick(lang, e.label)}</span>
                  <a href={`mailto:${e.mail}`} className="text-[14.5px] mt-1 hover:text-[#2749e1] transition-colors">
                    {e.mail}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

