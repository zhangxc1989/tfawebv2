import { useEffect, useRef } from 'react'
import { useContent } from '../contentStore'
import { useLang, pick } from '../i18n'
import { fullTiltPhases, fullTiltFrameUrl } from './config'
import { initFullTilt, type FullTiltCopy, type FullTiltController } from './scripts/fullTilt'

/** `**文字**` 渲染成加粗，方便后台在双语文案里标重点 */
function RichText({ value }: { value: string }) {
  return <>{value.split('**').map((part, index) => (index % 2 ? <strong key={index}>{part}</strong> : part))}</>
}

/** 全倾转序列帧区：滚动推进 420 帧 canvas 动画，逐项对齐同事 HomeFullTilt.astro */
export default function FullTiltSection() {
  const ref = useRef<HTMLElement>(null)
  const controllerRef = useRef<FullTiltController | null>(null)
  const copyRef = useRef<FullTiltCopy>({ stagePrefix: '', phases: [] })
  const { lang } = useLang()
  const { content } = useContent()
  const F = content.homeV2.fullTilt

  copyRef.current = {
    stagePrefix: pick(lang, F.stagePrefix),
    phases: F.phases.map((phase) => ({ title: pick(lang, phase.title), description: pick(lang, phase.description) })),
  }

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const controller = initFullTilt(el, () => copyRef.current)
    controllerRef.current = controller
    return () => {
      controller.stop()
      controllerRef.current = null
    }
  }, [])

  // 切换语言或后台改文案后立刻刷新画面上的阶段文字，不必等下一次滚动
  useEffect(() => {
    controllerRef.current?.refresh()
  }, [lang, content.homeV2.fullTilt])

  const first = fullTiltPhases[0]
  const firstCopy = F.phases[0]

  return (
    <section id="full-tilt" className="home-full-tilt" aria-labelledby="full-tilt-chapter-title" data-full-tilt ref={ref}>
      <header className="home-full-tilt__chapter" data-full-tilt-chapter>
        <div className="home-full-tilt__chapter-heading">
          <p className="home-full-tilt__chapter-chip">{pick(lang, F.chip)}</p>
          <h2 id="full-tilt-chapter-title" className="home-full-tilt__chapter-title">{pick(lang, F.chapterTitle)}</h2>
        </div>
        <p className="home-full-tilt__chapter-description">
          <RichText value={pick(lang, F.chapterDescription)} />
        </p>
      </header>

      <div className="home-full-tilt__stage" data-full-tilt-stage>
        <div className="home-full-tilt__scene">
          <div className="home-full-tilt__media" data-full-tilt-media>
            <img src={fullTiltFrameUrl(first, 0)} width={1920} height={1080} alt="" loading="lazy" data-full-tilt-poster />
            <canvas width={1920} height={1080} aria-hidden="true" data-full-tilt-canvas />
          </div>
          <div className="home-full-tilt__caption" data-full-tilt-caption>
            <div>
              <p className="home-full-tilt__stage-count" data-full-tilt-count>
                {pick(lang, F.stagePrefix)} 01 / {String(fullTiltPhases.length).padStart(2, '0')}
              </p>
              <h3 className="home-full-tilt__title" data-full-tilt-title>{firstCopy ? pick(lang, firstCopy.title) : first.title}</h3>
            </div>
            <p className="home-full-tilt__description" data-full-tilt-description>
              {firstCopy ? pick(lang, firstCopy.description) : first.description}
            </p>
          </div>
        </div>

        <div className="home-full-tilt__controls" data-full-tilt-controls>
          <nav className="home-full-tilt__timeline" aria-label={pick(lang, F.timelineAria)}>
            <div className="home-full-tilt__track" aria-hidden="true" />
            <ol className="home-full-tilt__steps">
              {fullTiltPhases.map((phase, index) => {
                const copy = F.phases[index]
                return (
                  <li key={phase.id}>
                    <button
                      type="button"
                      className="home-full-tilt__step"
                      aria-current={index === 0 ? 'step' : undefined}
                      data-full-tilt-step
                      disabled
                    >
                      <span className="home-full-tilt__marker" aria-hidden="true" />
                      <span className="home-full-tilt__step-title">{copy ? pick(lang, copy.title) : phase.title}</span>
                      <span className="home-full-tilt__step-summary">{copy ? pick(lang, copy.summary) : phase.summary}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </nav>
          <p className="home-full-tilt__cue">
            <span className="material-symbols-outlined" aria-hidden="true">arrow_downward</span>
            {pick(lang, F.cue)}
          </p>
        </div>
      </div>
    </section>
  )
}
