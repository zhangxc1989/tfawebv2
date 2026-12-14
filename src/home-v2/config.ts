/** 主页 V2 数据配置，逐项对齐同事 Astro 站点 */

export interface FlightRoutePoint { x: number; y: number; label: string }
export interface HomeFlightRouteData {
  title: string
  map: string
  app: string
  origin: FlightRoutePoint
  destination: FlightRoutePoint
  minutes: number
  distanceKm: number
}

export const MAP_WIDTH = 3628
export const MAP_HEIGHT = 2721

const beijingRoute: HomeFlightRouteData = {
  title: '北京大兴机场至中关村示范航线',
  map: '/home-v2/BeijingBeijing@4x.png',
  app: '/home-v2/app-beijing.png',
  origin: { x: 1588, y: 1580, label: '大兴机场 Vertiport' },
  destination: { x: 1986, y: 1152, label: '中关村核心起降点' },
  minutes: 15,
  distanceKm: 48,
}

export const mobilePhoneReferenceY =
  (beijingRoute.origin.y + beijingRoute.destination.y) / (2 * MAP_HEIGHT)

export const homeFlightRoutes: HomeFlightRouteData[] = [
  {
    title: '上海至南京示范航线',
    map: '/home-v2/ShanghaiNanjing@4x.png',
    app: '/home-v2/app-shanghai.png',
    origin: { x: 2488, y: 1380, label: '上海虹桥起降点' },
    destination: { x: 1420, y: 1214, label: '南京河西新城起降点' },
    minutes: 55,
    distanceKm: 285,
  },
  beijingRoute,
  {
    title: '深圳前海至广州珠江新城示范航线',
    map: '/home-v2/ShenzhenGuangzhou@4x.png',
    app: '/home-v2/app-guangzhou.png',
    origin: { x: 2208, y: 1468, label: '深圳前海起降点' },
    destination: { x: 1470, y: 1176, label: '广州珠江新城起降点' },
    minutes: 20,
    distanceKm: 75,
  },
]

export const heroHighlights = [
  {
    icon: 'travel', label: '机型亮点', title: '兼顾载荷与续航',
    description: '一体化全倾转飞行器构型，优化气动布局，兼顾载荷能力、续航表现与飞行稳定性，适配多元低空出行需求。',
    linkText: '查看机型参数',
  },
  {
    icon: 'mode_fan', label: '设计特点', title: '全倾转核心技术',
    description: '自研全倾转动力方案，实现垂直起降与高速巡航平滑切换，多重冗余设计，保障飞行安全与运行效率。',
    linkText: '了解技术优势',
  },
  {
    icon: 'location_city', label: '典型场景', title: '多元低空应用',
    description: '覆盖城市通勤、文旅观光、应急救援、空中接驳等多类场景，打造灵活可靠的低空交通载体。',
    linkText: '查看应用场景',
  },
]

export const fullTiltPhases = [
  { id: 'vtol', title: '垂直起飞', summary: '旋翼朝上提供升力', description: '六组旋翼向上提供升力，带动飞机垂直离地并爬升。', frameCount: 60, reverse: false, start: 0 },
  { id: 'transition', title: '倾转过渡', summary: '旋翼逐步转向前方', description: '旋翼逐步向前倾转，飞机开始加速。机翼随速度提升逐渐分担升力。', frameCount: 300, reverse: true, start: 0.25 },
  { id: 'cruise', title: '固定翼巡航', summary: '机翼承担主要升力', description: '机翼承担主要升力，旋翼持续提供向前的推力，飞机进入平飞巡航。', frameCount: 60, reverse: false, start: 0.75 },
] as const

export type FullTiltPhase = (typeof fullTiltPhases)[number]

export function fullTiltFrameUrl(phase: FullTiltPhase, index: number) {
  const frame = phase.reverse ? phase.frameCount - index : index + 1
  return `/home-v2/full-tilt/${phase.id}/${String(frame).padStart(4, '0')}.webp`
}

export const sitePages = [
  { path: '/', title: '主页' },
  { path: '/product', title: '鸿鹄系列eVTOL' },
  { path: '/news', title: '新闻动态' },
  { path: '/investors', title: '投资者中心' },
  { path: '/about', title: '关于我们' },
  { path: '/contact', title: '联系我们' },
]

export const footerContactGroups = [
  { label: '地址', icon: 'location_on', entries: ['长沙市岳麓西大道1698号麓谷科技创新创业园C栋1楼西北侧、1楼西南侧', '陕西省西安市雁塔区锦业一路58号嘉昱大厦A座16层'] },
  { label: '技术交流', icon: 'mail', entries: ['zhaoxianhang@huayuxx.com'] },
  { label: '商务对接', icon: 'mail', entries: ['xuelei@huayuxx.com', 'zhangxiaocong@huayuxx.com', 'yangsm@huayuxx.com'] },
  { label: '人事招聘', icon: 'mail', entries: ['hr@huayuxx.com'] },
]

export const footerSocialPlatforms = [
  { id: 'wechat', name: '微信公众号', logo: '/home-v2/wechat-logo.svg', qr: '/home-v2/wechat-qr.png' },
  { id: 'douyin', name: '抖音', logo: '/home-v2/douyin-logo.svg', qr: '/home-v2/douyin-qr.png' },
  { id: 'channels', name: '视频号', logo: '/home-v2/shipinhao-logo.svg', qr: '/home-v2/shipinhao-qr.png' },
  { id: 'rednote', name: '小红书', logo: '/home-v2/rednote-logo.svg', qr: '/home-v2/rednote-qr.png' },
  { id: 'bilibili', name: 'bilibili', logo: '/home-v2/bilibili-logo.svg', qr: '/home-v2/bilibili-qr.png' },
]
