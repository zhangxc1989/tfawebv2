import { useCountUp } from '../hooks/useCountUp'
import { useLang, pick } from '../i18n'
import { useContent } from '../contentStore'

function Spec({ value, dec, unit, label, suffix }: { value: number; dec: number; unit: string; label: { cn: string; en: string }; suffix?: { cn: string; en: string } }) {
  const { ref, val } = useCountUp(value, dec)
  const { lang } = useLang()
  return (
    <div className="reveal px-2 py-8 lg:py-12">
      <div className="flex items-baseline gap-1">
        <span ref={ref} className="font-num text-[40px] lg:text-[56px] font-semibold leading-none">
          {val}
        </span>
        {unit && <span className="text-[16px] lg:text-[20px] font-medium ml-1">{unit}</span>}
      </div>
      <p className="mt-3 text-[13px] lg:text-[14px] text-[#4b4f57] tracking-[0.18em]">
        {pick(lang, label)}
      </p>
      {suffix && <p className="mt-1 text-[12px] text-[#4b4f57]/80">{pick(lang, suffix)}</p>}
    </div>
  )
}

export default function Specs() {
  const { specs } = useContent().content
  return (
    <section className="relative">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-10 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-2">
          {specs.map((s, i) => (
            <div key={i} className={i % 3 !== 2 ? 'md:border-r border-black/10' : ''}>
              <Spec value={s.value} dec={s.dec} unit={s.unit} label={s.label} suffix={s.suffix} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
