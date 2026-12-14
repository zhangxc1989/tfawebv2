import { useEffect, useRef, useState } from 'react'

/**
 * Counts up to `target` when the element scrolls into view.
 * `decimals` 控制小数位（如 11.8 传 1），不再做任何取整/四舍五入。
 */
export function useCountUp(target: number, decimals = 0, duration = 1600) {
  const ref = useRef<HTMLSpanElement>(null)
  const [val, setVal] = useState('0')
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true
          const t0 = performance.now()
          const tick = (t: number) => {
            const p = Math.min((t - t0) / duration, 1)
            const eased = 1 - Math.pow(1 - p, 3)
            const v = target * eased
            setVal(
              decimals > 0
                ? v.toFixed(decimals)
                : Math.round(v).toLocaleString()
            )
            if (p < 1) requestAnimationFrame(tick)
            else setVal(decimals > 0 ? target.toFixed(decimals) : target.toLocaleString())
          }
          requestAnimationFrame(tick)
          io.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [target, decimals, duration])

  return { ref, val }
}
