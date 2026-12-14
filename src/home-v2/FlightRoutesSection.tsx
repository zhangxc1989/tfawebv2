import { useEffect, useRef } from 'react'
import type { HomeV2Route } from '../content'
import { useContent } from '../contentStore'
import { useLang, pick } from '../i18n'
import { MAP_WIDTH, MAP_HEIGHT } from './config'
import { initHomeFlightScene } from './scripts/scrollAnimations'

/** 单条航线卡片：地图 + SVG 路径 + 起降点 + 手机预览，对齐同事 HomeFlightRoute.astro */
function FlightRoute({ route }: { route: HomeV2Route }) {
  const { lang } = useLang()
  const { content } = useContent()
  const R = content.homeV2.routes
  const { origin, destination, minutes } = route
  const routeCenterX = (origin.x + destination.x) / (2 * MAP_WIDTH)
  const routeCenterY = (origin.y + destination.y) / (2 * MAP_HEIGHT)
  const routeDirection = Math.sign(destination.x - origin.x)
  const path = `M ${origin.x} ${origin.y} C ${origin.x + 100 * routeDirection} ${origin.y - 727} ${destination.x - 150 * routeDirection} ${destination.y - 482} ${destination.x} ${destination.y}`
  const maskId = `flight-route-reveal-${origin.x}-${destination.x}`
  const pointStyle = (p: { x: number; y: number }) => ({
    ['--point-x' as string]: `${100 * p.x / MAP_WIDTH}%`,
    ['--point-y' as string]: `${100 * p.y / MAP_HEIGHT}%`,
  })
  const originText = pick(lang, route.originLabel)
  const destinationText = pick(lang, route.destinationLabel)

  return (
    <section className="home-showcase" data-home-showcase aria-label={pick(lang, route.title)}>
      <div className="home-showcase__stage" data-home-showcase-stage>
        <div
          className="home-flight-route__layout"
          style={{
            ['--route-center-x' as string]: routeCenterX,
            ['--route-center-y' as string]: routeCenterY,
          }}
        >
          <div className="home-flight-route__map">
            <img className="home-flight-route__map-image" src={route.map} alt="" />
            <div className="home-flight-route__overlay">
              <svg className="home-flight-route__lines" viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} aria-hidden="true">
                <defs>
                  <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={MAP_WIDTH} height={MAP_HEIGHT}>
                    <path className="home-flight-route__reveal" d={path} pathLength="1" fill="none" stroke="#fff" strokeWidth="31" />
                  </mask>
                </defs>
                <path className="home-flight-route__line" d={path} vectorEffect="non-scaling-stroke" mask={`url(#${maskId})`} />
              </svg>
              <div className="home-flight-route__point" data-home-flight-origin style={pointStyle(origin)}>
                <span className="home-flight-route__marker home-flight-route__marker--origin" aria-hidden="true" />
                <span className="home-flight-route__label">{originText}</span>
              </div>
              <div className="home-flight-route__point" data-home-flight-destination style={pointStyle(destination)}>
                <span className="home-flight-route__marker home-flight-route__marker--destination">
                  <span>{minutes}</span><span className="home-flight-route__unit">{pick(lang, R.minuteUnit)}</span>
                </span>
                <span className="home-flight-route__label">{destinationText}</span>
              </div>
            </div>
          </div>

          <div className="home-flight-route__phone">
            <img
              src={route.app}
              alt={`${pick(lang, route.title)} · ${originText} → ${destinationText} · ${minutes} ${pick(lang, R.minuteUnit)} · ${route.distanceKm} ${pick(lang, R.distanceUnit)}`}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/** 航线滚动舞台：多条航线 sticky 层层切换，SVG 路径绘制，手机预览滑入 */
export default function FlightRoutesSection() {
  const ref = useRef<HTMLElement>(null)
  const { lang } = useLang()
  const { content } = useContent()
  const R = content.homeV2.routes

  useEffect(() => {
    const scene = ref.current
    if (!scene) return
    const stop = initHomeFlightScene(scene, true)
    return () => stop?.()
  }, [])

  return (
    <section className="home-flight-scene" data-home-flight-scene aria-label={pick(lang, R.ariaLabel)} ref={ref}>
      <div className="home-flight-scene__stage" data-home-flight-scene-stage>
        {R.list.map((route, index) => <FlightRoute route={route} key={route.title.cn || index} />)}
        <div
          className="home-flight-scene__progress"
          data-home-flight-progress
          role="progressbar"
          aria-label={pick(lang, R.progressLabel)}
          aria-valuenow={0}
        />
      </div>
    </section>
  )
}
