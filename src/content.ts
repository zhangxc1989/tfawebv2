import type { Bi } from './i18n'
export type { Bi } from './i18n'

/* ============================================================
 * 全站内容模型 —— 网站所有文字的唯一数据源（默认值）
 * 运行时优先级：默认值 < 服务器 /api/content < content-override.json < 管理后台本地修改
 * ============================================================ */

/* ================= 货运机型（独立机型页） ================= */
export interface CargoMetric { label: Bi; value: string; unit?: Bi; note?: Bi; /** 大数字字体颜色（可选） */ color?: string }
export interface CargoSpec { label: Bi; value: Bi }
export interface CargoModel {
  kicker: Bi
  title: Bi
  subtitle: Bi
  desc: Bi
  maker: Bi
  status: Bi
  img: string
  metrics: CargoMetric[]
  specs: CargoSpec[]
  note: Bi
}

/* ================= 资质、专利与飞行记录 ================= */
export interface CredentialItem {
  kind: Bi
  title: Bi
  detail: Bi
  date?: string
  img: string
}
export interface Credentials {
  kicker: Bi
  title: Bi
  items: CredentialItem[]
  proof: { kind: Bi; title: Bi; detail: Bi; img: string }
}

export interface SpecItem { value: number; dec: number; unit: string; label: Bi; suffix?: Bi }
export interface Feature { id: string; idx: string; img: string; title: Bi; short: Bi; paras: Bi[] }
export interface Scene { img: string; name: Bi; en: Bi; desc: Bi; /** 场景演示视频（可选）：设置后场景卡片出现「点击观看」按钮，点击弹出播放 */ video?: string }
/** 页脚社媒二维码卡片：img 为空时前台显示占位框（预留位置） */
export interface SocialQR { img: string; name: Bi; sub: Bi }
export interface Milestone { year: string; title: Bi; desc: Bi }
export interface NewsItem { id: string; date: string; img?: string; tag: Bi; title: Bi; excerpt: Bi; body: Bi[] }

export type SectionLayout = 'split-left' | 'split-right' | 'banner' | 'text' | 'cards'
/** 卡片阵列版式中的单张卡片 */
export interface SectionCard {
  img: string
  title: Bi
  points: Bi[]
}
export interface ProductSection {
  id: string
  layout: SectionLayout
  kicker: Bi
  title: Bi
  desc: Bi
  paras: Bi[]
  img: string
  caption?: Bi
  /** cards 版式使用的卡片列表 */
  items?: SectionCard[]
}

export interface FontSel { stack: string; url?: string }
export interface Theme { body: FontSel; display: FontSel; num: FontSel }

/** 首页 V2（滚动叙事版）内容：所有文案双语，后台「首页」页签可编辑 */
export interface HomeV2Highlight { icon: string; label: Bi; title: Bi; description: Bi; linkText: Bi }
export interface HomeV2Route {
  /** 双语航线名称，同时用于无障碍标签 */
  title: Bi
  /** 地图底图 / App 预览图路径 */
  map: string; app: string
  /** 起降点在底图上的像素坐标（底图 3628×2721） */
  origin: { x: number; y: number }; destination: { x: number; y: number }
  originLabel: Bi; destinationLabel: Bi
  minutes: number; distanceKm: number
}
export interface HomeV2PhaseCopy { title: Bi; summary: Bi; description: Bi }

export interface SiteContent {
  site: { logoWhite: string; logoInk: string }
  nav: {
    home: Bi; product: Bi; tech: Bi; about: Bi; news: Bi; downloads: Bi; contact: Bi
    sub: { overview: Bi; features: Bi; specs: Bi; scenes: Bi }
  }
  hero: { kicker: Bi; title1: Bi; title2: Bi; sub: Bi; cta: Bi; tags: Bi; cities: Bi; side: Bi; img: string }
  home: {
    flagship: { kicker: Bi; title: Bi; desc: Bi; cta: Bi; img: string }
    aboutTitle: Bi; aboutKicker: Bi
    newsTitle: Bi; newsKicker: Bi; newsAll: Bi
  }
  /** 当前首页（V2）全部内容；旧版 hero/home 字段仅保留兼容，首页不再读取 */
  homeV2: {
    hero: {
      title: Bi; description: Bi; cta: Bi; scrollCue: Bi; scrollText: Bi; highlightsAria: Bi
      video: string
      highlights: HomeV2Highlight[]
    }
    intro: { title: Bi; description: Bi }
    routes: { ariaLabel: Bi; progressLabel: Bi; minuteUnit: Bi; distanceUnit: Bi; list: HomeV2Route[] }
    fullTilt: {
      chip: Bi; chapterTitle: Bi; chapterDescription: Bi; cue: Bi; stagePrefix: Bi; timelineAria: Bi
      /** 固定 3 项，与 420 帧序列帧资源一一对应；只改文案不改数量 */
      phases: HomeV2PhaseCopy[]
    }
  }
  specs: SpecItem[]
  product: {
    heroKicker: Bi; heroTitle: Bi; heroDesc: Bi
    overview: { kicker: Bi; title: Bi; desc: Bi; img: string }
    specsKicker: Bi
    sections: ProductSection[]
  }
  featuresKicker: Bi
  featuresBg: string
  viewFeature: Bi
  features: Feature[]
  scenes: { kicker: Bi; intro: Bi; list: Scene[] }
  tech: {
    heroKicker: Bi; heroTitle: Bi; heroDesc: Bi
    sysTitle: Bi; sysKicker: Bi
    platTitle: Bi; platKicker: Bi
    sys: { title: Bi; desc: Bi }[]
    platforms: { title: Bi; desc: Bi }[]
    stats: { n: string; unit: Bi; label: Bi }[]
    /** 试验机图集：动态列表，可在后台增删排序；旧版 galImg/galCaption 自动迁移为第一项 */
    gallery: { img: string; caption: Bi }[]
  }
  about: {
    heroKicker: Bi; heroTitle: Bi
    introTitle: Bi; introKicker: Bi
    intro: Bi[]
    cities: Bi[]
    teamTitle: Bi; teamKicker: Bi; team: Bi; teamTags: Bi; teamImg: string; teamCaption: Bi
    msTitle: Bi; msKicker: Bi
    milestones: Milestone[]
  }
  investors: { title: Bi; list: { img: string; name: Bi }[] }
  news: NewsItem[]
  newsPage: { heroKicker: Bi; heroTitle: Bi; heroDesc: Bi }
  downloads: {
    heroKicker: Bi; heroTitle: Bi; heroDesc: Bi
    list: { title: Bi; desc: Bi }[]
    note: Bi; mail: string
  }
  contact: {
    heroKicker: Bi; heroTitle: Bi; heroDesc: Bi
    addresses: Bi[]
    emails: { label: Bi; mail: string }[]
    mail: string
    form: {
      title: Bi; name: Bi; org: Bi; phone: Bi; email: Bi; type: Bi; types: Bi[]
      msg: Bi; submit: Bi; note: Bi; sent: Bi; subject: Bi
    }
  }
  ui: {
    learnMore: Bi; readMore: Bi; backProduct: Bi; backNews: Bi; getFile: Bi
    footerSlogan: Bi; icp: Bi; copyright: Bi; quickNav: Bi; contactUs: Bi; addrLabel: Bi; adminLink: Bi
  }
  social: { title: Bi; list: SocialQR[] }
  cargoModels: CargoModel[]
  cargoSections: ProductSection[]
  cargoScenes: { kicker: Bi; intro: Bi; list: Scene[] }
  credentials: Credentials
  theme: Theme
}

export const DEFAULT_CONTENT: SiteContent = {
  "site": {
    "logoWhite": "img/logo-white.png",
    "logoInk": "img/logo-ink.png"
  },
  "nav": {
    "home": {
      "cn": "首页",
      "en": "Home"
    },
    "product": {
      "cn": "产品中心",
      "en": "Product"
    },
    "tech": {
      "cn": "核心技术",
      "en": "Technology"
    },
    "about": {
      "cn": "关于我们",
      "en": "About"
    },
    "news": {
      "cn": "新闻动态",
      "en": "News"
    },
    "downloads": {
      "cn": "资料下载",
      "en": "Downloads"
    },
    "contact": {
      "cn": "联系我们",
      "en": "Contact"
    },
    "sub": {
      "overview": {
        "cn": "产品概览",
        "en": "Overview"
      },
      "features": {
        "cn": "六大核心设计特点",
        "en": "Six Design Highlights"
      },
      "specs": {
        "cn": "性能参数规格",
        "en": "Specifications"
      },
      "scenes": {
        "cn": "四大应用场景",
        "en": "Applications"
      }
    }
  },
  "hero": {
    "kicker": {
      "cn": "TRANSFUTURE AVIATION",
      "en": "TRANSFUTURE AVIATION"
    },
    "title1": {
      "cn": "以科技重构飞行",
      "en": "Redefine flight through technology, "
    },
    "title2": {
      "cn": "以飞行连接世界",
      "en": "connect the world through flight."
    },
    "sub": {
      "cn": "中国全倾转 eVTOL 技术路线先行者 ",
      "en": "China’s pioneer of fully tiltrotor eVTOL technology "
    },
    "cta": {
      "cn": "探索鸿鹄",
      "en": "Explore Honghu"
    },
    "tags": {
      "cn": "全倾转 eVTOL · 纯电动 · 零碳排",
      "en": "Fully Tiltrotor eVTOL · All-Electric · Zero Emission"
    },
    "cities": {
      "cn": "长沙 · 西安 · 济南",
      "en": "Changsha · Xi’an · Jinan"
    },
    "side": {
      "cn": "HONGHU",
      "en": "HONGHU"
    },
    "img": "video/fully tiltrotor prototype.mp4"
  },
  "home": {
    "flagship": {
      "kicker": {
        "cn": "FLAGSHIP eVTOL",
        "en": "FLAGSHIP eVTOL"
      },
      "title": {
        "cn": "鸿鹄 系列",
        "en": "Honghu Series"
      },
      "desc": {
        "cn": "致力于未来城市空中交通 —— 客运载人、货运载物、空中救护等特种场景应用。",
        "en": "Dedicated to future urban air mobility — passenger transport, cargo, air ambulance and more."
      },
      "cta": {
        "cn": "进入产品中心",
        "en": "Explore the Product"
      },
      "img": "video/3D.mp4"
    },
    "aboutTitle": {
      "cn": "关于华羽先翔",
      "en": "About TransFuture"
    },
    "aboutKicker": {
      "cn": "ABOUT US",
      "en": "ABOUT US"
    },
    "newsTitle": {
      "cn": "新闻动态",
      "en": "News"
    },
    "newsKicker": {
      "cn": "LATEST NEWS",
      "en": "LATEST NEWS"
    },
    "newsAll": {
      "cn": "全部新闻",
      "en": "All News"
    }
  },
  "homeV2": {
    "hero": {
      "title": { "cn": "鸿鹄系列 eVTOL", "en": "Honghu Series eVTOL" },
      "description": { "cn": "下一代低空出行飞行器", "en": "Next-Generation Low-Altitude Mobility Aircraft" },
      "cta": { "cn": "了解鸿鹄", "en": "Explore Honghu" },
      "scrollCue": { "cn": "向下", "en": "Scroll" },
      "scrollText": { "cn": "探索未来出行新可能", "en": "Explore New Possibilities in Mobility" },
      "highlightsAria": { "cn": "产品亮点", "en": "Product Highlights" },
      "video": "/home-v2/home_vid.mp4",
      "highlights": [
        {
          "icon": "travel",
          "label": { "cn": "机型亮点", "en": "Aircraft Highlight" },
          "title": { "cn": "兼顾载荷与续航", "en": "Payload Meets Range" },
          "description": { "cn": "一体化全倾转飞行器构型，优化气动布局，兼顾载荷能力、续航表现与飞行稳定性，适配多元低空出行需求。", "en": "An integrated tiltrotor configuration with optimized aerodynamics, balancing payload, endurance and flight stability for diverse low-altitude mobility needs." },
          "linkText": { "cn": "查看机型参数", "en": "View Specifications" }
        },
        {
          "icon": "mode_fan",
          "label": { "cn": "设计特点", "en": "Design Feature" },
          "title": { "cn": "全倾转核心技术", "en": "Core Tiltrotor Technology" },
          "description": { "cn": "自研全倾转动力方案，实现垂直起降与高速巡航平滑切换，多重冗余设计，保障飞行安全与运行效率。", "en": "Our self-developed tiltrotor propulsion enables smooth transitions between vertical take-off and high-speed cruise, with multiple redundancies for safety and efficiency." },
          "linkText": { "cn": "了解技术优势", "en": "Discover the Technology" }
        },
        {
          "icon": "location_city",
          "label": { "cn": "典型场景", "en": "Applications" },
          "title": { "cn": "多元低空应用", "en": "Versatile Low-Altitude Uses" },
          "description": { "cn": "覆盖城市通勤、文旅观光、应急救援、空中接驳等多类场景，打造灵活可靠的低空交通载体。", "en": "From urban commuting and sightseeing to emergency response and air shuttles, it is a flexible and reliable low-altitude mobility platform." },
          "linkText": { "cn": "查看应用场景", "en": "View Scenarios" }
        }
      ]
    },
    "intro": {
      "title": { "cn": "告别拥堵，空中速达", "en": "Leave Traffic Behind, Arrive by Air" },
      "description": { "cn": "打破地面路网限制，以低空航线连接城市起降点，重塑城际通勤效率", "en": "Break free from ground traffic and connect city vertiports through low-altitude routes, reshaping intercity commuting" }
    },
    "routes": {
      "ariaLabel": { "cn": "航线预览", "en": "Flight Route Preview" },
      "progressLabel": { "cn": "航线预览滚动进度", "en": "Flight Route Scroll Progress" },
      "minuteUnit": { "cn": "分钟", "en": "min" },
      "distanceUnit": { "cn": "公里", "en": "km" },
      "list": [
        {
          "title": { "cn": "上海至南京示范航线", "en": "Shanghai–Nanjing Demonstration Route" },
          "map": "/home-v2/ShanghaiNanjing@4x.png",
          "app": "/home-v2/app-shanghai.png",
          "origin": { "x": 2488, "y": 1380 },
          "destination": { "x": 1420, "y": 1214 },
          "originLabel": { "cn": "上海虹桥起降点", "en": "Shanghai Hongqiao Vertiport" },
          "destinationLabel": { "cn": "南京河西新城起降点", "en": "Nanjing Hexi New City Vertiport" },
          "minutes": 55,
          "distanceKm": 285
        },
        {
          "title": { "cn": "北京大兴机场至中关村示范航线", "en": "Beijing Daxing Airport–Zhongguancun Demonstration Route" },
          "map": "/home-v2/BeijingBeijing@4x.png",
          "app": "/home-v2/app-beijing.png",
          "origin": { "x": 1588, "y": 1580 },
          "destination": { "x": 1986, "y": 1152 },
          "originLabel": { "cn": "大兴机场 Vertiport", "en": "Daxing Airport Vertiport" },
          "destinationLabel": { "cn": "中关村核心起降点", "en": "Zhongguancun Core Vertiport" },
          "minutes": 15,
          "distanceKm": 48
        },
        {
          "title": { "cn": "深圳前海至广州珠江新城示范航线", "en": "Shenzhen Qianhai–Guangzhou Zhujiang New Town Demonstration Route" },
          "map": "/home-v2/ShenzhenGuangzhou@4x.png",
          "app": "/home-v2/app-guangzhou.png",
          "origin": { "x": 2208, "y": 1468 },
          "destination": { "x": 1470, "y": 1176 },
          "originLabel": { "cn": "深圳前海起降点", "en": "Shenzhen Qianhai Vertiport" },
          "destinationLabel": { "cn": "广州珠江新城起降点", "en": "Guangzhou Zhujiang New Town Vertiport" },
          "minutes": 20,
          "distanceKm": 75
        }
      ]
    },
    "fullTilt": {
      "chip": { "cn": "全倾转旋翼", "en": "Fully Tiltrotor" },
      "chapterTitle": { "cn": "从垂直・到向前", "en": "From Vertical to Forward" },
      "chapterDescription": { "cn": "无缝实现垂直起降与高速巡航模态转换，兼顾 **旋翼灵活起降** 与 **固定翼高效巡航** 双重优势", "en": "Seamlessly transition between vertical take-off and high-speed cruise, combining **rotor flexibility** with **efficient fixed-wing cruise**." },
      "cue": { "cn": "滚动推进动画 · 点击阶段可跳转", "en": "Scroll to advance · Click a stage to jump" },
      "stagePrefix": { "cn": "阶段", "en": "Stage" },
      "timelineAria": { "cn": "全倾转动画阶段", "en": "Tiltrotor Animation Stages" },
      "phases": [
        {
          "title": { "cn": "垂直起飞", "en": "Vertical Take-off" },
          "summary": { "cn": "旋翼朝上提供升力", "en": "Rotors Up for Lift" },
          "description": { "cn": "六组旋翼向上提供升力，带动飞机垂直离地并爬升。", "en": "Six rotor groups provide upward lift, taking the aircraft vertically off the ground and climbing." }
        },
        {
          "title": { "cn": "倾转过渡", "en": "Transition" },
          "summary": { "cn": "旋翼逐步转向前方", "en": "Rotors Tilt Forward" },
          "description": { "cn": "旋翼逐步向前倾转，飞机开始加速。机翼随速度提升逐渐分担升力。", "en": "The rotors gradually tilt forward and the aircraft accelerates. As speed builds, the wings take over an increasing share of the lift." }
        },
        {
          "title": { "cn": "固定翼巡航", "en": "Fixed-Wing Cruise" },
          "summary": { "cn": "机翼承担主要升力", "en": "Wings Provide Main Lift" },
          "description": { "cn": "机翼承担主要升力，旋翼持续提供向前的推力，飞机进入平飞巡航。", "en": "The wings provide the main lift while the rotors supply forward thrust, and the aircraft settles into level cruise." }
        }
      ]
    }
  },
  "specs": [
    {
      "value": 11.8,
      "dec": 1,
      "unit": "m",
      "label": {
        "cn": "翼 展",
        "en": "Wingspan"
      }
    },
    {
      "value": 2500,
      "dec": 0,
      "unit": "kg",
      "label": {
        "cn": "最大起飞重量",
        "en": "MTOW"
      }
    },
    {
      "value": 320,
      "dec": 0,
      "unit": "km/h",
      "label": {
        "cn": "最大巡航速度",
        "en": "Max Cruise Speed"
      }
    },
    {
      "value": 450,
      "dec": 0,
      "unit": "kg",
      "label": {
        "cn": "载 重 量",
        "en": "Payload"
      }
    },
    {
      "value": 6,
      "dec": 0,
      "unit": "",
      "label": {
        "cn": "核载成员",
        "en": "Seats"
      },
      "suffix": {
        "cn": "1 飞行员 + 5 乘客",
        "en": "1 pilot + 5 passengers"
      }
    },
    {
      "value": 60,
      "dec": 0,
      "unit": "min",
      "label": {
        "cn": "续 航 时 间",
        "en": "Endurance"
      }
    }
  ],
  "product": {
    "heroKicker": {
      "cn": "HONGHU · eVTOL",
      "en": "HONGHU · eVTOL"
    },
    "heroTitle": {
      "cn": "鸿鹄系列 eVTOL",
      "en": "Honghu Series eVTOL"
    },
    "heroDesc": {
      "cn": "国内首个全倾转旋翼 eVTOL。鸿鹄系列 eVTOL 以六旋翼全倾转滑流舵布局，打通城际空中走廊，让跨城出行像地面打车一样简单。",
      "en": "China's first fully tiltrotor eVTOL. With a six-rotor fully tiltrotor slipstream rudder layout, Honghu series eVTOL opens intercity air corridors, making cross-city travel as easy as hailing a ride."
    },
    "overview": {
      "kicker": {
        "cn": "FLAGSHIP eVTOL",
        "en": "FLAGSHIP eVTOL"
      },
      "title": {
        "cn": "鸿鹄",
        "en": "Honghu"
      },
      "desc": {
        "cn": "客运载人、货运载物、空中救护——一套平台覆盖低空经济核心场景。",
        "en": "Passenger transport, cargo and air ambulance — one platform for the core scenarios of the low-altitude economy."
      },
      "img": "img/aircraft.jpg"
    },
    "specsKicker": {
      "cn": "SPECIFICATIONS",
      "en": "SPECIFICATIONS"
    },
    "sections": [
      {
        "id": "cabin",
        "layout": "cards",
        "kicker": {
          "cn": "CABIN LAYOUT",
          "en": "CABIN LAYOUT"
        },
        "title": {
          "cn": "舱内布局",
          "en": "Cabin Layout"
        },
        "desc": {
          "cn": "一「形」多能 · 货运、医疗、通勤、商务多种构型快速互换",
          "en": "One airframe, many roles — quick swap between cargo, medical, commuter and business layouts"
        },
        "paras": [
          {
            "cn": "鸿鹄 座舱预留模块化接口，同一平台可在客运、货运与医疗救援等构型间快速切换，覆盖多元运营场景。",
            "en": "With modular cabin interfaces, the Honghu switches quickly between passenger, cargo and medical-rescue configurations — one platform serving diverse operational scenarios."
          }
        ],
        "img": "",
        "items": [
          {
            "img": "img/cabin-cargo.png",
            "title": {
              "cn": "货运物流版",
              "en": "Cargo"
            },
            "points": [
              {
                "cn": "座舱满载标准化货箱，舱容利用率高",
                "en": "Cabin fully loaded with standardized cargo containers for high volume utilization"
              },
              {
                "cn": "面向支线物流、即时配送、应急物资运输",
                "en": "For regional logistics, instant delivery and emergency supply transport"
              },
              {
                "cn": "载人与货运构型快速互换，提高日利用率",
                "en": "Quick swap between passenger and cargo layouts for higher daily utilization"
              }
            ]
          },
          {
            "img": "img/cabin-medical.png",
            "title": {
              "cn": "医疗救援布局",
              "en": "Medical Rescue"
            },
            "points": [
              {
                "cn": "可装载标准担架与随机医护席位",
                "en": "Carries a standard stretcher and medical attendant seats"
              },
              {
                "cn": "预留急救设备、药品冷藏空间",
                "en": "Reserved space for emergency equipment and refrigerated medicine"
              },
              {
                "cn": "面向空中 120、器官转运等场景",
                "en": "For air ambulance, organ transport and other critical missions"
              }
            ]
          },
          {
            "img": "img/cabin-business.png",
            "title": {
              "cn": "五座商务布局",
              "en": "5-Seat Business"
            },
            "points": [
              {
                "cn": "1+2+2 宽适座椅，预留独立行李舱",
                "en": "1+2+2 spacious seating with a dedicated luggage compartment"
              },
              {
                "cn": "面向商务包机、城际商务飞行",
                "en": "For business charter and intercity business flights"
              },
              {
                "cn": "空间宽敞，兼顾私密性与舒适性",
                "en": "A spacious cabin balancing privacy and comfort"
              }
            ]
          },
          {
            "img": "img/cabin-commuter.png",
            "title": {
              "cn": "六座通勤布局",
              "en": "6-Seat Commuter"
            },
            "points": [
              {
                "cn": "1+2+3 载人布局，单架次运力大",
                "en": "1+2+3 seating for maximum per-flight capacity"
              },
              {
                "cn": "面向城市空中巴士、机场接驳",
                "en": "For urban air shuttle and airport transfer services"
              },
              {
                "cn": "摊薄单座成本，提升运营经济性",
                "en": "Lower per-seat cost for better operating economics"
              }
            ]
          }
        ]
      }
    ]
  },
  "featuresKicker": {
    "cn": "DESIGN HIGHLIGHTS",
    "en": "DESIGN HIGHLIGHTS"
  },
  "featuresBg": "img/dark-detail.jpg",
  "viewFeature": {
    "cn": "查看专题",
    "en": "READ MORE"
  },
  "features": [
    {
      "id": "tiltrotor",
      "idx": "01",
      "title": {
        "cn": "六旋翼全倾转滑流舵布局",
        "en": "Six-Rotor Fully Tiltrotor Slipstream Rudder Layout"
      },
      "short": {
        "cn": "兼顾垂直起降与高速巡航的全倾转构型",
        "en": "Fully tiltrotor configuration for both VTOL and high-speed cruise"
      },
      "paras": [
        {
          "cn": "鸿鹄系列eVTOL 采用六旋翼全倾转滑流舵布局——六副旋翼在垂直起降阶段提供稳定升力，转入巡航后整体倾转 90°，化身高效率的推进螺旋桨，让飞行器像固定翼飞机一样高速飞行。",
          "en": "Honghu Series eVTOL adopts a six-rotor fully tiltrotor slipstream rudder layout. The six rotors provide stable lift during vertical take-off and landing, then tilt 90° as one for cruise, becoming highly efficient propellers that let the aircraft fly fast like a fixed-wing airplane."
        },
        {
          "cn": "全倾转构型被公认为 eVTOL 的最优技术路线：悬停与巡航共用一套动力系统，没有冗余的升力单元，巡航效率显著高于复合翼与多旋翼构型。团队在该构型上拥有十余年的预研积累，是国内最早完成全倾转旋翼样机飞行试验的团队。",
          "en": "The fully tiltrotor configuration is widely regarded as the optimal eVTOL architecture: hover and cruise share one propulsion system with no redundant lift units, delivering far better cruise efficiency than lift-plus-cruise or multirotor designs. The team has over a decade of R&D on this configuration and was the first in China to complete flight tests of a fully tiltrotor prototype."
        }
      ],
      "img": "img/aircraft.jpg"
    },
    {
      "id": "propeller",
      "idx": "02",
      "title": {
        "cn": "高性能低噪声螺旋桨技术",
        "en": "High-Performance Low-Noise Propeller Technology"
      },
      "short": {
        "cn": "更安静的城市场景空中出行体验",
        "en": "A quieter air-mobility experience for urban environments"
      },
      "paras": [
        {
          "cn": "噪声是 eVTOL 进入城市上空的核心门槛。团队针对城市低空运行场景，自研高性能低噪声螺旋桨，通过翼型优化、桨尖修形与转速策略控制，在保证推力的同时显著降低气动噪声。",
          "en": "Noise is the key threshold for eVTOL operations over cities. For low-altitude urban operations, the team developed high-performance low-noise propellers in-house — through airfoil optimization, blade-tip shaping and RPM scheduling — significantly reducing aeroacoustic noise without sacrificing thrust."
        },
        {
          "cn": "低噪声设计与全电动力系统相辅相成，让鸿鹄在城市楼宇间起降时，将对地面社区的噪声干扰降到最低，为未来规模化城市空中出行奠定社会接受度基础。",
          "en": "Combined with the all-electric powertrain, the low-noise design minimizes disturbance to ground communities when Honghu takes off and lands between city buildings, building public acceptance for large-scale urban air mobility."
        }
      ],
      "img": "img/dark-detail.jpg"
    },
    {
      "id": "flightcontrol",
      "idx": "03",
      "title": {
        "cn": "适航级三余度飞行控制系统",
        "en": "Airworthiness-Grade Triplex Flight Control System"
      },
      "short": {
        "cn": "面向适航取证的冗余安全设计",
        "en": "Redundant safety design for airworthiness certification"
      },
      "paras": [
        {
          "cn": "鸿鹄系列 eVTOL 搭载适航级三余度飞行控制系统：三套独立的飞控计算机实时交叉校验，任意单点故障甚至双点故障下，系统仍能安全控制飞行器完成飞行或安全降落。",
          "en": "Honghu Series eVTOL carries an airworthiness-grade triplex flight control system: three independent flight computers cross-check each other in real time, keeping the aircraft safely controllable through flight or a safe landing even under single- or dual-point failures."
        },
        {
          "cn": "从传感器、计算机到执行机构，全链路冗余设计对标民航适航标准。团队拥有国家级适航认证经验，与适航审定中心保持长期合作，让鸿鹄系列的适航取证路径清晰可行。",
          "en": "From sensors and computers to actuators, the fully redundant chain is designed to civil airworthiness standards. With national-level certification experience and long-term cooperation with airworthiness authorities, the team has a clear and viable certification path for the Honghu series."
        }
      ],
      "img": "img/aircraft.jpg"
    },
    {
      "id": "ai-perception",
      "idx": "04",
      "title": {
        "cn": "人工智能视觉感知定位技术",
        "en": "AI Visual Perception and Positioning"
      },
      "short": {
        "cn": "环境理解、定位与构图、安全性评估",
        "en": "Environment understanding, positioning and mapping, safety assessment"
      },
      "paras": [
        {
          "cn": "鸿鹄系列 eVTOL 集成人工智能视觉感知定位技术，通过机载视觉系统实时理解飞行环境，完成障碍物识别、定位与构图、起降场安全性评估等关键任务。",
          "en": "Honghu Series eVTOL integrates AI-based visual perception and positioning. The onboard vision system understands the flight environment in real time, performing obstacle detection, positioning and mapping, and landing-site safety assessment."
        },
        {
          "cn": "这项技术让飞行器在复杂城市低空环境中具备自主感知能力，是实现高等级智能驾驶与未来无人化运营的核心底座。",
          "en": "This gives the aircraft autonomous perception in complex low-altitude urban environments — the foundation for high-level intelligent flight and future uncrewed operations."
        }
      ],
      "img": "img/scene-2.jpg"
    },
    {
      "id": "electric",
      "idx": "05",
      "title": {
        "cn": "全电动力 · 清洁能源",
        "en": "All-Electric Power · Clean Energy"
      },
      "short": {
        "cn": "纯电动载人飞行器，零碳排放",
        "en": "All-electric passenger aircraft with zero carbon emissions"
      },
      "paras": [
        {
          "cn": "鸿鹄系列 eVTOL 采用纯电驱动，飞行阶段零碳排放、低噪声、低运维成本，天然契合“双碳”目标与绿色出行趋势。",
          "en": "The Honghu series eVTOL adopts all-electric propulsion.  Zero carbon emissions in flight, low noise and low operating cost, naturally aligned with carbon-neutrality goals and green mobility."
        },
        {
          "cn": "分布式电推进架构让动力布置更加自由，配合团队自研的能源管理系统，实现高效、安全、可监控的能量流分配。",
          "en": "The distributed electric propulsion architecture frees up powerplant layout, and together with the in-house energy management system enables efficient, safe and monitorable power distribution."
        }
      ],
      "img": "img/hero.jpg"
    },
    {
      "id": "first",
      "idx": "06",
      "title": {
        "cn": "国内首个全倾转旋翼 eVTOL",
        "en": "China's First Fully tiltrotor eVTOL"
      },
      "short": {
        "cn": "率先完成样机飞行试验的技术路线",
        "en": "The first architecture in China to complete prototype flight tests"
      },
      "paras": [
        {
          "cn": "鸿鹄系列是国内首个完成样机飞行试验的全倾转旋翼 eVTOL。从缩比验证机到全尺寸工程样机，团队已成功完成上百架次飞行测试，验证了全倾转构型的工程可行性。",
          "en": "The Honghu series is China's first fully tiltrotor eVTOL to complete prototype flight tests. From scaled demonstrators to the full-size engineering prototype, the team has completed over a hundred test flights, proving the engineering feasibility of the full tilt-rotor architecture."
        },
        {
          "cn": "这一里程碑确立了华羽先翔在中国全倾转 eVTOL 技术路线上的先行者地位，也为后续适航取证与商业化运营积累了宝贵的飞行数据。",
          "en": "This milestone established TransFuture as the pioneer of fully tiltrotor eVTOL in China, accumulating valuable flight data for airworthiness certification and commercial operations."
        }
      ],
      "img": "img/scene-1.jpg"
    }
  ],
  "scenes": {
    "kicker": {
      "cn": "APPLICATION SCENARIOS",
      "en": "APPLICATION SCENARIOS"
    },
    "intro": {
      "cn": "跨越山海，连接城市 —— 让天堑变通途，让远方触手可及。",
      "en": "Across mountains and seas, connecting cities — turning barriers into thoroughfares."
    },
    "list": [
      {
        "img": "img/scene-1.jpg",
        "name": {
          "cn": "城市群短途通勤",
          "en": "Cross-City Commuting"
        },
        "en": {
          "cn": "CROSS-CITY COMMUTING",
          "en": "CROSS-CITY COMMUTING"
        },
        "desc": {
          "cn": "连接城市群核心节点，跨越山海连接城市，让一小时空中生活圈成为现实。",
          "en": "Linking core nodes of city clusters across mountains and seas, making the one-hour air living circle a reality."
        },
        "video": "video/mu99n5pz-shanghai2hangzhou.mp4"
      },
      {
        "img": "img/scene-3.jpg",
        "name": {
          "cn": "城市通勤",
          "en": "Urban Commuting"
        },
        "en": {
          "cn": "URBAN COMMUTING",
          "en": "URBAN COMMUTING"
        },
        "desc": {
          "cn": "避开地面拥堵，在城市楼宇与交通枢纽之间建立快速空中通道。",
          "en": "Bypassing ground congestion with fast air corridors between city buildings and transport hubs."
        }
      },
      {
        "img": "img/scene-2.jpg",
        "name": {
          "cn": "救援场景",
          "en": "Emergency Scenarios"
        },
        "en": {
          "cn": "EMERGENCY SCENARIOS",
          "en": "EMERGENCY SCENARIOS"
        },
        "desc": {
          "cn": "为生命开辟空中通道，快速响应医疗转运与应急救援任务。",
          "en": "Opening air corridors for lives — rapid response for medical transfer and emergency rescue."
        }
      },
      {
        "img": "img/scene-4.jpg",
        "name": {
          "cn": "旅游观光",
          "en": "Sightseeing & Tourism"
        },
        "en": {
          "cn": "SIGHTSEEING & TOURISM",
          "en": "SIGHTSEEING & TOURISM"
        },
        "desc": {
          "cn": "换个高度看世界，为文旅产业带来全新的低空观光体验。",
          "en": "See the world from a new height — a brand-new low-altitude sightseeing experience for tourism."
        }
      }
    ]
  },
  "tech": {
    "heroKicker": {
      "cn": "CORE TECHNOLOGY",
      "en": "CORE TECHNOLOGY"
    },
    "heroTitle": {
      "cn": "核心技术",
      "en": "Core Technology"
    },
    "heroDesc": {
      "cn": "十余年新概念垂直起降飞行器研发积累，覆盖总体设计、飞控仿真、环境感知与飞行试验的完整技术体系。",
      "en": "Over a decade of novel VTOL R&D — a complete technology system spanning overall design, flight control & simulation, environment perception and flight testing."
    },
    "sysTitle": {
      "cn": "技术体系",
      "en": "Technology System"
    },
    "sysKicker": {
      "cn": "TECHNOLOGY SYSTEM",
      "en": "TECHNOLOGY SYSTEM"
    },
    "platTitle": {
      "cn": "科研平台与成果",
      "en": "Research Platforms & Achievements"
    },
    "platKicker": {
      "cn": "PLATFORMS & RESULTS",
      "en": "PLATFORMS & RESULTS"
    },
    "sys": [
      {
        "title": {
          "cn": "总体设计",
          "en": "Overall Design"
        },
        "desc": {
          "cn": "飞机气动总体设计能力覆盖构型论证、气动布局、重量重心与性能评估，拥有 30 余种飞行器型号的总体设计经验。",
          "en": "Aircraft overall design capabilities covering configuration trade studies, aerodynamic layout, weight & balance and performance assessment, with experience across 30+ aircraft programs."
        }
      },
      {
        "title": {
          "cn": "飞控仿真",
          "en": "Flight Control & Simulation"
        },
        "desc": {
          "cn": "适航级三余度飞控系统研发，配套全数字仿真与半实物仿真平台，控制律在仿真中充分验证后再上机试飞。",
          "en": "Airworthiness-grade triplex flight control development, backed by full digital and hardware-in-the-loop simulation — control laws are fully verified in simulation before flight."
        }
      },
      {
        "title": {
          "cn": "环境感知",
          "en": "Environment Perception"
        },
        "desc": {
          "cn": "人工智能视觉感知定位技术，实现障碍物识别、定位与构图、起降场安全性评估，支撑高等级智能驾驶。",
          "en": "AI visual perception and positioning for obstacle detection, localization & mapping and landing-site safety assessment, enabling high-level intelligent flight."
        }
      },
      {
        "title": {
          "cn": "飞行试验",
          "en": "Flight Testing"
        },
        "desc": {
          "cn": "从缩比验证机到全尺寸工程样机，已成功完成上百架次飞行测试，具备完整的飞行试验组织与数据分析能力。",
          "en": "From scaled demonstrators to the full-size prototype, over a hundred test flights completed — full capability in flight-test organization and data analysis."
        }
      }
    ],
    "platforms": [
      {
        "title": {
          "cn": "飞行器基础布局全国重点实验室",
          "en": "National Key Laboratory of Aircraft Configuration"
        },
        "desc": {
          "cn": "核心研发团队依托的国家级科研平台之一。",
          "en": "One of the national research platforms behind the core team."
        }
      },
      {
        "title": {
          "cn": "飞机电推进技术工信部重点实验室",
          "en": "MIIT Key Laboratory of Aircraft Electric Propulsion"
        },
        "desc": {
          "cn": "支撑全电动力系统研发与验证。",
          "en": "Supporting R&D and validation of the all-electric powertrain."
        }
      }
    ],
    "stats": [
      {
        "n": "17",
        "unit": {
          "cn": "项",
          "en": ""
        },
        "label": {
          "cn": "国家级/省部级课题",
          "en": "National / provincial research programs"
        }
      },
      {
        "n": "30",
        "unit": {
          "cn": "项",
          "en": "+"
        },
        "label": {
          "cn": "授权国家专利",
          "en": "Granted national patents"
        }
      },
      {
        "n": "60",
        "unit": {
          "cn": "篇",
          "en": "+"
        },
        "label": {
          "cn": "SCI 收录论文",
          "en": "SCI-indexed papers"
        }
      },
      {
        "n": "18",
        "unit": {
          "cn": "项",
          "en": ""
        },
        "label": {
          "cn": "科技成果/竞赛奖项",
          "en": "Sci-tech & competition awards"
        }
      }
    ],
    "gallery": [
      {
        "img": "img/team-grid.jpg",
        "caption": {
          "cn": "团队研制的创新布局试验飞行器（部分）—— 短距/垂直起降、联翼、飞翼、复合翼、可变构型、分布式推进",
          "en": "Selected experimental aircraft developed by the team — STOL/VTOL, joined-wing, flying-wing, compound-wing, morphing and distributed-propulsion configurations"
        }
      }
    ]
  },
  "about": {
    "heroKicker": {
      "cn": "ABOUT US",
      "en": "ABOUT US"
    },
    "heroTitle": {
      "cn": "天空，从来不是极限。",
      "en": "The Sky Was Never the Limit."
    },
    "introTitle": {
      "cn": "企业介绍",
      "en": "The Company"
    },
    "introKicker": {
      "cn": "COMPANY",
      "en": "COMPANY"
    },
    "intro": [
      {
        "cn": "长沙华羽先翔航空科技有限公司是中国全倾转 eVTOL 技术路线先行者，深耕 eVTOL 研发制造。公司发源于素有「中国飞机设计总师的摇篮」之称的西北工业大学航空学院，核心研发团队依托飞行器基础布局全国重点实验室、飞机电推进技术工信部重点实验室等多重国家级科研平台，深度参与 C919 等国家级重大航空科研项目，完成前沿技术从实验室到产业化落地的全链条突破。",
        "en": "Changsha TransFuture Aviation Technology Co., Ltd. is China’s pioneer of full tilt-rotor eVTOL technology. Originating from the School of Aeronautics at Northwestern Polytechnical University — known as “the cradle of China’s chief aircraft designers” — the core team is backed by national research platforms including the National Key Laboratory of Aircraft Configuration and the MIIT Key Laboratory of Aircraft Electric Propulsion, and has been deeply involved in national programs such as the C919, taking frontier technologies from lab to industrialization."
      },
      {
        "cn": "公司总部设于长沙，研发中心位于西安，济南设有分中心。2026 年，公司完成蚂蚁集团战略领投的超亿元 Pre-A+ 轮融资，累计融资数亿元。",
        "en": "Headquartered in Changsha, with an R&D center in Xi’an and a branch in Jinan. In 2026, the company closed an over-100-million-yuan Pre-A+ round strategically led by Ant Group, bringing total funding to several hundred million yuan."
      }
    ],
    "cities": [
      {
        "cn": "长沙 · 总部",
        "en": "Changsha · HQ"
      },
      {
        "cn": "西安 · 研发中心",
        "en": "Xi’an · R&D Center"
      },
      {
        "cn": "济南 · 分中心",
        "en": "Jinan · Branch"
      }
    ],
    "teamTitle": {
      "cn": "研发团队背景",
      "en": "The Team"
    },
    "teamKicker": {
      "cn": "TEAM",
      "en": "TEAM"
    },
    "team": {
      "cn": "团队长期服务于航空工业集团、中国商飞等企事业单位，拥有 C919、歼 20 等 30 余种飞行器型号的科研与产业化经验，多次获得国家科技进步奖、省部级科技进步奖。专业方向覆盖飞机气动总体设计、飞行力学与控制、飞行器能源管理、飞行器视觉导航、飞行试验等。",
      "en": "The team has long served AVIC, COMAC and other major aerospace organizations, with research and industrialization experience across 30+ aircraft programs including the C919 and J-20, and has won multiple National Science and Technology Progress Awards. Expertise covers aerodynamic and overall design, flight mechanics and control, energy management, visual navigation and flight testing."
    },
    "teamTags": {
      "cn": "C919 · J-20 · 30+ 飞行器型号经验",
      "en": "C919 · J-20 · 30+ AIRCRAFT PROGRAMS"
    },
    "teamImg": "img/team-grid.jpg",
    "teamCaption": {
      "cn": "团队研制的创新布局试验飞行器（部分）",
      "en": "Selected experimental aircraft developed by the team"
    },
    "msTitle": {
      "cn": "发展里程碑",
      "en": "Milestones"
    },
    "msKicker": {
      "cn": "MILESTONES",
      "en": "MILESTONES"
    },
    "milestones": [
      {
        "year": "2007s",
        "title": {
          "cn": "技术积累",
          "en": "Technology Accumulation"
        },
        "desc": {
          "cn": "团队围绕新概念垂直起降飞行器开展十余年持续预研，完成多型验证机研制与试飞。",
          "en": "Over a decade of continuous research on novel VTOL aircraft, with multiple demonstrators built and flight-tested."
        }
      },
      {
        "year": "2024",
        "title": {
          "cn": "公司成立",
          "en": "Company Founded"
        },
        "desc": {
          "cn": "长沙华羽先翔航空科技有限公司注册成立，总部落户长沙，研发中心布局西安、济南。",
          "en": "TransFuture Aviation founded and headquartered in Changsha, with R&D presence in Xi’an and Jinan."
        }
      },
      {
        "year": "2024–2025",
        "title": {
          "cn": "样机试飞",
          "en": "Prototype Flight Tests"
        },
        "desc": {
          "cn": "鸿鹄系列工程样机完成上百架次飞行测试，验证全倾转构型工程可行性。",
          "en": "Honghu engineering prototypes completed over a hundred test flights, proving the full tilt-rotor architecture."
        }
      },
      {
        "year": "2026.08",
        "title": {
          "cn": "Pre-A+ 轮融资",
          "en": "Pre-A+ Funding"
        },
        "desc": {
          "cn": "完成蚂蚁集团领投的超亿元 Pre-A+ 轮融资，加速适航取证与商业化布局。",
          "en": "Closed an over-100-million-yuan Pre-A+ round led by Ant Group, accelerating certification and commercialization."
        }
      },
      {
        "year": "2026.09",
        "title": {
          "cn": "原型机亮相",
          "en": "Prototype Unveiled"
        },
        "desc": {
          "cn": "鸿鹄 eVTOL 预生产原型机正式亮相；公司获评“杰出投资价值企业”。",
          "en": "The pre-production Honghu eVTOL prototype was officially unveiled; the company was named an “Outstanding Investment-Value Enterprise”."
        }
      }
    ]
  },
  "investors": {
    "title": {
      "cn": "我们的投资者",
      "en": "OUR INVESTORS"
    },
    "list": [
      {
        "img": "img/inv-0.png",
        "name": {
          "cn": "蚂蚁集团",
          "en": "Ant Group"
        }
      },
      {
        "img": "img/inv-1.png",
        "name": {
          "cn": "彼岸时代",
          "en": "Beyond Era"
        }
      },
      {
        "img": "img/inv-3.png",
        "name": {
          "cn": "复星创富",
          "en": "Fosun Capital"
        }
      },
      {
        "img": "img/inv-4.png",
        "name": {
          "cn": "湘江通航",
          "en": "Xiangjiang General Aviation"
        }
      },
      {
        "img": "img/inv-5.png",
        "name": {
          "cn": "劲邦资本",
          "en": "JBC Capital"
        }
      },
      {
        "img": "img/inv-2.png",
        "name": {
          "cn": "战略投资方",
          "en": "Strategic Investors"
        }
      }
    ]
  },
  "news": [
    {
      "id": "funding",
      "date": "2026-08-20",
      "tag": {
        "cn": "企业动态",
        "en": "Company"
      },
      "title": {
        "cn": "蚂蚁集团领投，华羽先翔完成超亿元 Pre-A+ 轮融资",
        "en": "TransFuture Closes 100M+ Pre-A+ Round Led by Ant Group"
      },
      "excerpt": {
        "cn": "本轮融资由蚂蚁集团领投、彼岸时代及复星创富跟投。资金将重点用于加速鸿鹄系列 eVTOL 的适航取证，以及低空出行及商业场景的落地与创新。",
        "en": "The round was led by Ant Group, with participation from Beyond Era and Fosun Capital. Proceeds will accelerate airworthiness certification of the Honghu eVTOL series and the commercialization of low-altitude mobility."
      },
      "img": "img/news-funding.jpg",
      "body": [
        {
          "cn": "2026 年 8 月，长沙华羽先翔航空科技有限公司宣布完成超亿元 Pre-A+ 轮融资。本轮融资由蚂蚁集团领投、彼岸时代及复星创富跟投。",
          "en": "In August 2026, Changsha TransFuture Aviation Technology Co., Ltd. announced the closing of an over-100-million-yuan Pre-A+ funding round, led by Ant Group with participation from Beyond Era and Fosun Capital."
        },
        {
          "cn": "本轮融资资金将重点用于加速鸿鹄系列 eVTOL 的适航取证进程，推进量产能力建设，以及低空出行和商业场景的落地与创新。",
          "en": "The proceeds will be used to accelerate airworthiness certification of the Honghu eVTOL series, build production capacity, and advance the commercialization of low-altitude mobility scenarios."
        },
        {
          "cn": "作为国内全倾转 eVTOL 技术路线的先行者，华羽先翔将持续推动“安全、安静、经济”的空中出行产品走向规模化运营。",
          "en": "As the pioneer of full tilt-rotor eVTOL in China, TransFuture will continue to bring safe, quiet and affordable air-mobility products to large-scale operation."
        }
      ]
    },
    {
      "id": "prototype",
      "date": "2026-09-04",
      "tag": {
        "cn": "企业动态",
        "en": "Company"
      },
      "title": {
        "cn": "鸿鹄 eVTOL｜华羽先翔预生产原型机正式亮相",
        "en": "Honghu eVTOL: TransFuture Unveils Pre-Production Prototype"
      },
      "excerpt": {
        "cn": "鸿鹄 eVTOL 预生产原型机正式亮相，标志全倾转技术路线从工程验证迈向适航取证阶段。",
        "en": "The pre-production Honghu eVTOL prototype was officially unveiled, marking the transition of the full tilt-rotor architecture from engineering validation to airworthiness certification."
      },
      "body": [
        {
          "cn": "2026 年 9 月，华羽先翔鸿鹄 eVTOL 预生产原型机正式亮相。该原型机采用六旋翼全倾转滑流舵布局，最大起飞重量 2500 kg，核载 6 人。",
          "en": "In September 2026, TransFuture officially unveiled the pre-production prototype of the Honghu eVTOL — a six-rotor full tilt-rotor aircraft with a 2,500 kg MTOW and six seats."
        },
        {
          "cn": "预生产原型机的亮相，标志着鸿鹄系列从工程验证阶段迈向适航取证阶段，为后续量产与商业化运营奠定坚实基础。",
          "en": "The unveiling marks the series’ transition from engineering validation to airworthiness certification, laying a solid foundation for production and commercial operations."
        }
      ]
    },
    {
      "id": "award",
      "date": "2026-09-04",
      "tag": {
        "cn": "企业荣誉",
        "en": "Honors"
      },
      "title": {
        "cn": "华羽先翔荣获“杰出投资价值企业”，董事长兼 CEO 白志亮获评“新质生产力先锋人物”",
        "en": "TransFuture Named “Outstanding Investment-Value Enterprise”; Chairman & CEO Bai Zhiliang Honored"
      },
      "excerpt": {
        "cn": "凭借全倾转 eVTOL 技术路线与清晰的商业化路径，公司获评“杰出投资价值企业”。",
        "en": "Recognized for its full tilt-rotor eVTOL architecture and clear commercialization path, the company was named an “Outstanding Investment-Value Enterprise”."
      },
      "body": [
        {
          "cn": "2026 年 9 月，华羽先翔凭借在全倾转 eVTOL 领域的技术积累与商业化前景，获评“杰出投资价值企业”；董事长兼 CEO 白志亮博士获评“新质生产力先锋人物”。",
          "en": "In September 2026, TransFuture was named an “Outstanding Investment-Value Enterprise” for its technology and commercialization prospects in full tilt-rotor eVTOL, while Chairman & CEO Dr. Bai Zhiliang was honored as a “Pioneer of New Quality Productive Forces”."
        },
        {
          "cn": "荣誉背后，是团队十余年在新概念垂直起降飞行器领域的持续深耕，以及上百架次飞行测试积累的工程实力。",
          "en": "Behind the honors lies the team’s decade-long dedication to novel VTOL aircraft and the engineering strength proven by over a hundred test flights."
        }
      ]
    }
  ],
  "newsPage": {
    "heroKicker": {
      "cn": "NEWS",
      "en": "NEWS"
    },
    "heroTitle": {
      "cn": "新闻动态",
      "en": "News & Updates"
    },
    "heroDesc": {
      "cn": "融资、获奖、展会、战略合作与试飞进展——鸿鹄的每一步，持续更新。",
      "en": "Funding, honors, exhibitions, partnerships and flight-test progress — every step of Honghu, continuously updated."
    }
  },
  "downloads": {
    "heroKicker": {
      "cn": "DOWNLOADS",
      "en": "DOWNLOADS"
    },
    "heroTitle": {
      "cn": "资料下载",
      "en": "Downloads"
    },
    "heroDesc": {
      "cn": "产品 PPT、产品简介与技术资料 PDF。资料面向合作伙伴开放，点击按钮即可通过邮件向我们索取。",
      "en": "Product deck, brochure and technical datasheet (PDF). Materials are available to partners — request them via email."
    },
    "list": [
      {
        "title": {
          "cn": "产品 PPT",
          "en": "Product Deck (PPT)"
        },
        "desc": {
          "cn": "鸿鹄 产品亮点与商业模式介绍。",
          "en": "Highlights and business model of Honghu."
        }
      },
      {
        "title": {
          "cn": "产品简介",
          "en": "Product Brochure"
        },
        "desc": {
          "cn": "鸿鹄系列 eVTOL 概览、参数与应用场景。",
          "en": "Overview, specifications and applications of the Honghu eVTOL series."
        }
      },
      {
        "title": {
          "cn": "技术资料 PDF",
          "en": "Technical Datasheet (PDF)"
        },
        "desc": {
          "cn": "核心技术指标与设计特点详解。",
          "en": "Detailed technical specifications and design highlights."
        }
      }
    ],
    "note": {
      "cn": "* 英文版资料正在筹备中（二期上线），如需英文材料请邮件联系 zhangxiaocong@huayuxx.com。",
      "en": "* More materials are on the way. For any request, please email zhangxiaocong@huayuxx.com."
    },
    "mail": "mkt@huayuxx.com"
  },
  "contact": {
    "heroKicker": {
      "cn": "CONTACT",
      "en": "CONTACT"
    },
    "heroTitle": {
      "cn": "联系我们",
      "en": "Contact Us"
    },
    "heroDesc": {
      "cn": "无论是商务合作、采购意向还是投资洽谈，都欢迎与我们联系。",
      "en": "For business cooperation, purchase intent or investment inquiries — we’d love to hear from you."
    },
    "addresses": [
      {
        "cn": "湖南省长沙市岳麓西大道 1698 号麓谷科技创新创业园 C 栋 1 楼",
        "en": "1F, Building C, Lugu Sci-Tech Innovation Park, 1698 Yuelu West Avenue, Changsha, Hunan, China"
      },
      {
        "cn": "陕西省西安市雁塔区锦业一路 58 号嘉昱大厦 A 座 16 层",
        "en": "16F, Tower A, Jiayu Building, 58 Jinye 1st Road, Yanta District, Xi’an, Shaanxi, China"
      }
    ],
    "emails": [
      {
        "label": {
          "cn": "技术交流",
          "en": "Technical Exchange"
        },
        "mail": "zhaoxianhang@huayuxx.com"
      },
      {
        "label": {
          "cn": "商务对接",
          "en": "Business Cooperation"
        },
        "mail": "xuelei@huayuxx.com"
      },
      {
        "label": {
          "cn": "商务对接",
          "en": "Business Cooperation"
        },
        "mail": "zhangxiaocong@huayuxx.com"
      },
      {
        "label": {
          "cn": "商务对接",
          "en": "Business Cooperation"
        },
        "mail": "yangsm@huayuxx.com"
      },
      {
        "label": {
          "cn": "人事招聘",
          "en": "Careers"
        },
        "mail": "hr@huayuxx.com"
      }
    ],
    "mail": "mkt@huayuxx.com",
    "form": {
      "title": {
        "cn": "商务合作咨询",
        "en": "Business Inquiry"
      },
      "name": {
        "cn": "您的姓名",
        "en": "Your name"
      },
      "org": {
        "cn": "公司 / 机构",
        "en": "Company / Organization"
      },
      "phone": {
        "cn": "联系电话",
        "en": "Phone"
      },
      "email": {
        "cn": "电子邮箱",
        "en": "Email"
      },
      "type": {
        "cn": "合作类型",
        "en": "Inquiry type"
      },
      "types": [
        {
          "cn": "商务合作",
          "en": "Business cooperation"
        },
        {
          "cn": "采购意向",
          "en": "Purchase intent"
        },
        {
          "cn": "投资洽谈",
          "en": "Investment"
        },
        {
          "cn": "媒体采访",
          "en": "Media"
        },
        {
          "cn": "其他",
          "en": "Other"
        }
      ],
      "msg": {
        "cn": "留言内容",
        "en": "Message"
      },
      "submit": {
        "cn": "提交咨询",
        "en": "Submit"
      },
      "note": {
        "cn": "提交后将调起您的邮件客户端，内容自动填入，发送到我们的商务邮箱。",
        "en": "Submitting opens your email client with the message pre-filled, addressed to our business team."
      },
      "sent": {
        "cn": "已为您生成邮件，请在邮件客户端中发送。",
        "en": "Email draft created — please send it from your email client."
      },
      "subject": {
        "cn": "网站咨询",
        "en": "Website Inquiry"
      }
    }
  },
  "ui": {
    "learnMore": {
      "cn": "了解更多",
      "en": "Learn more"
    },
    "readMore": {
      "cn": "阅读全文",
      "en": "Read more"
    },
    "backProduct": {
      "cn": "返回产品中心",
      "en": "Back to Product"
    },
    "backNews": {
      "cn": "返回新闻列表",
      "en": "Back to News"
    },
    "getFile": {
      "cn": "联系获取资料",
      "en": "Request via Email"
    },
    "footerSlogan": {
      "cn": "重新定义城际出行，让空中交通成为未来生活的常态。",
      "en": "Redefining intercity travel — making air mobility part of everyday life."
    },
    "icp": {
      "cn": "湘ICP备2024059410号-1",
      "en": "Xiang ICP No. 2024059410-1"
    },
    "copyright": {
      "cn": "©2024 长沙华羽先翔航空科技有限公司 版权所有",
      "en": "©2024 TransFuture Aviation Technology Co., Ltd."
    },
    "quickNav": {
      "cn": "网站导航",
      "en": "Sitemap"
    },
    "contactUs": {
      "cn": "联系我们",
      "en": "Contact"
    },
    "addrLabel": {
      "cn": "公司地址",
      "en": "Addresses"
    },
    "adminLink": {
      "cn": "管理",
      "en": "Admin"
    }
  },
  "social": {
    "title": {
      "cn": "关注我们",
      "en": "FOLLOW US"
    },
    "list": [
      {
        "img": "",
        "name": {
          "cn": "公众号 /WeChat Official Accounts",
          "en": "WeChat Official Accounts"
        },
        "sub": {
          "cn": "扫码关注",
          "en": "Scan to follow"
        }
      },
      {
        "img": "",
        "name": {
          "cn": "抖音 /Douyin",
          "en": "Douyin"
        },
        "sub": {
          "cn": "扫码关注",
          "en": "Scan to follow"
        }
      }
    ]
  },
  "cargoModels": [
    {
      "kicker": { "cn": "HONGHU CARGO · ELECTRIC", "en": "HONGHU CARGO · ELECTRIC" },
      "title": { "cn": "鸿鹄货运型 · 纯电版", "en": "Honghu Cargo Electric" },
      "subtitle": { "cn": "全倾转 eVTOL 纯电货运平台", "en": "All-electric full tilt-rotor cargo platform" },
      "desc": {
        "cn": "面向支线物流、即时配送与应急物资运输的纯电动货运飞行器。基于鸿鹄 MARK 全倾转旋翼平台打造，以模块化货舱实现高效空中货运。",
        "en": "An all-electric cargo aircraft for regional logistics, instant delivery and emergency supply transport. Built on the Honghu MARK full tilt-rotor platform with a modular cargo cabin for efficient air freight."
      },
      "maker": { "cn": "华羽先翔 · TransFuture Aviation", "en": "TransFuture Aviation" },
      "status": { "cn": "研发中", "en": "In development" },
      "img": "img/aircraft.jpg",
      "metrics": [
        { "label": { "cn": "最大起飞重量", "en": "Maximum take-off mass" }, "value": "2500", "unit": { "cn": "kg", "en": "kg" } },
        { "label": { "cn": "最大商载", "en": "Maximum payload" }, "value": "800", "unit": { "cn": "kg", "en": "kg" }, "note": { "cn": "示例", "en": "sample" } },
        { "label": { "cn": "最大巡航速度", "en": "Maximum cruise speed" }, "value": "280", "unit": { "cn": "km/h", "en": "km/h" } },
        { "label": { "cn": "设计航程", "en": "Design range" }, "value": "350", "unit": { "cn": "km", "en": "km" } }
      ],
      "specs": [
        { "label": { "cn": "翼展", "en": "Wingspan" }, "value": { "cn": "11.8 m", "en": "11.8 m" } },
        { "label": { "cn": "机长", "en": "Length" }, "value": { "cn": "12.5 m", "en": "12.5 m" } },
        { "label": { "cn": "货舱容积", "en": "Cargo volume" }, "value": { "cn": "8.5 m³", "en": "8.5 m³" } },
        { "label": { "cn": "动力形式", "en": "Powerplant" }, "value": { "cn": "全电动力 · 分布式电推进", "en": "All-electric distributed propulsion" } },
        { "label": { "cn": "货舱门尺寸", "en": "Cargo door" }, "value": { "cn": "1.2 m × 1.0 m", "en": "1.2 m × 1.0 m" } },
        { "label": { "cn": "适航状态", "en": "Certification" }, "value": { "cn": "取证推进中", "en": "In certification" } }
      ],
      "note": {
        "cn": "* 当前参数为版面演示用示例数据，请在管理后台替换为纯电版的真实规格。",
        "en": "* Figures above are sample data for layout preview. Replace them with the actual specifications of the electric version in the content manager."
      }
    },
    {
      "kicker": { "cn": "HONGHU CARGO · HYBRID", "en": "HONGHU CARGO · HYBRID" },
      "title": { "cn": "鸿鹄货运型 · 混动版", "en": "Honghu Cargo Hybrid" },
      "subtitle": { "cn": "全倾转 eVTOL 油电混动货运平台", "en": "Hybrid-electric full tilt-rotor cargo platform" },
      "desc": {
        "cn": "面向长航程、大商载货运任务的油电混合动力货运飞行器。基于鸿鹄 MARK 全倾转旋翼平台打造，以燃油发电与电推进组合延长航程，兼顾载荷与运营半径。",
        "en": "A hybrid-electric cargo aircraft for long-range, high-payload freight missions. Built on the Honghu MARK full tilt-rotor platform, it combines fuel-generated power with electric propulsion to extend range while carrying heavier loads."
      },
      "maker": { "cn": "华羽先翔 · TransFuture Aviation", "en": "TransFuture Aviation" },
      "status": { "cn": "概念设计", "en": "Concept design" },
      "img": "img/aircraft.jpg",
      "metrics": [
        { "label": { "cn": "最大起飞重量", "en": "Maximum take-off mass" }, "value": "3200", "unit": { "cn": "kg", "en": "kg" }, "note": { "cn": "示例", "en": "sample" } },
        { "label": { "cn": "最大商载", "en": "Maximum payload" }, "value": "1200", "unit": { "cn": "kg", "en": "kg" }, "note": { "cn": "示例", "en": "sample" } },
        { "label": { "cn": "最大巡航速度", "en": "Maximum cruise speed" }, "value": "260", "unit": { "cn": "km/h", "en": "km/h" }, "note": { "cn": "示例", "en": "sample" } },
        { "label": { "cn": "设计航程", "en": "Design range" }, "value": "800", "unit": { "cn": "km", "en": "km" }, "note": { "cn": "示例", "en": "sample" } }
      ],
      "specs": [
        { "label": { "cn": "翼展", "en": "Wingspan" }, "value": { "cn": "13.2 m", "en": "13.2 m" } },
        { "label": { "cn": "机长", "en": "Length" }, "value": { "cn": "13.8 m", "en": "13.8 m" } },
        { "label": { "cn": "货舱容积", "en": "Cargo volume" }, "value": { "cn": "12 m³", "en": "12 m³" } },
        { "label": { "cn": "动力形式", "en": "Powerplant" }, "value": { "cn": "油电混动 · 分布式电推进", "en": "Hybrid-electric distributed propulsion" } },
        { "label": { "cn": "货舱门尺寸", "en": "Cargo door" }, "value": { "cn": "1.4 m × 1.1 m", "en": "1.4 m × 1.1 m" } },
        { "label": { "cn": "适航状态", "en": "Certification" }, "value": { "cn": "概念设计阶段", "en": "Concept stage" } }
      ],
      "note": {
        "cn": "* 当前参数为版面演示用示例数据，请在管理后台替换为混动版的真实规格。",
        "en": "* Figures above are sample data for layout preview. Replace them with the actual specifications of the hybrid version in the content manager."
      }
    }
  ],
  "cargoSections": [
    {
      "id": "cargo-cabin",
      "layout": "split-left",
      "kicker": { "cn": "CABIN LAYOUT", "en": "CABIN LAYOUT" },
      "title": { "cn": "货运构型", "en": "Cargo Configuration" },
      "desc": {
        "cn": "座舱满载标准化货箱，舱容利用率高；载人与货运构型可快速互换，提高日利用率。",
        "en": "The cabin takes standardized cargo containers for high volume utilization, with quick swaps between passenger and cargo layouts for higher daily utilization."
      },
      "paras": [
        { "cn": "座舱满载标准化货箱，舱容利用率高", "en": "Cabin fully loaded with standardized cargo containers for high volume utilization" },
        { "cn": "面向支线物流、即时配送、应急物资运输", "en": "For regional logistics, instant delivery and emergency supply transport" },
        { "cn": "载人与货运构型快速互换，提高日利用率", "en": "Quick swap between passenger and cargo layouts for higher daily utilization" }
      ],
      "img": "img/cabin-cargo.png"
    }
  ],
  "cargoScenes": {
    "kicker": { "cn": "CARGO APPLICATIONS", "en": "CARGO APPLICATIONS" },
    "intro": {
      "cn": "连接支线与末端，让货物飞起来 —— 高效、灵活、低碳的空中货运网络。",
      "en": "Connecting regional routes and last-mile delivery — an efficient, flexible and low-carbon air freight network."
    },
    "list": [
      {
        "img": "img/scene-1.jpg",
        "name": { "cn": "支线物流", "en": "Regional Logistics" },
        "en": { "cn": "REGIONAL LOGISTICS", "en": "REGIONAL LOGISTICS" },
        "desc": {
          "cn": "连接城市群核心节点与偏远地区，快速运送高附加值货物。",
          "en": "Linking city clusters with remote regions for fast delivery of high-value goods."
        }
      },
      {
        "img": "img/scene-2.jpg",
        "name": { "cn": "即时配送", "en": "Instant Delivery" },
        "en": { "cn": "INSTANT DELIVERY", "en": "INSTANT DELIVERY" },
        "desc": {
          "cn": "面向时效性要求高的包裹与生鲜运输，构建空中快速通道。",
          "en": "Fast air corridors for time-sensitive parcels and fresh goods."
        }
      },
      {
        "img": "img/scene-3.jpg",
        "name": { "cn": "应急物资运输", "en": "Emergency Supply" },
        "en": { "cn": "EMERGENCY SUPPLY", "en": "EMERGENCY SUPPLY" },
        "desc": {
          "cn": "在地面交通受阻时快速投送药品、血液与救灾物资。",
          "en": "Rapid delivery of medicine, blood and relief supplies when ground routes are blocked."
        }
      },
      {
        "img": "img/scene-4.jpg",
        "name": { "cn": "城际货运", "en": "Intercity Freight" },
        "en": { "cn": "INTERCITY FREIGHT", "en": "INTERCITY FREIGHT" },
        "desc": {
          "cn": "填补干线运输与末端配送之间的空档，提升整体物流效率。",
          "en": "Bridging trunk transport and last-mile delivery for better overall logistics efficiency."
        }
      }
    ]
  },
  "credentials": {
    "kicker": { "cn": "CREDENTIALS & ACHIEVEMENTS", "en": "CREDENTIALS & ACHIEVEMENTS" },
    "title": { "cn": "资质、专利与飞行记录", "en": "Patents, Credentials and Flight Record" },
    "items": [
      {
        "kind": { "cn": "国家科研平台", "en": "National Research Platform" },
        "title": { "cn": "飞行器基础布局全国重点实验室", "en": "National Key Laboratory of Aircraft Configuration" },
        "detail": { "cn": "核心研发团队依托的国家级科研平台之一", "en": "One of the national research platforms behind the core team" },
        "img": "img/team-grid.jpg"
      },
      {
        "kind": { "cn": "国家科研平台", "en": "National Research Platform" },
        "title": { "cn": "飞机电推进技术工信部重点实验室", "en": "MIIT Key Laboratory of Aircraft Electric Propulsion" },
        "detail": { "cn": "支撑全电动力系统研发与验证", "en": "Supporting R&D and validation of the all-electric powertrain" },
        "img": "img/dark-detail.jpg"
      },
      {
        "kind": { "cn": "授权专利", "en": "Granted Patents" },
        "title": { "cn": "授权国家专利 30+ 项", "en": "30+ Granted National Patents" },
        "detail": { "cn": "覆盖总体设计、飞控与电推进等核心技术领域", "en": "Covering overall design, flight control and electric propulsion" },
        "img": "img/aircraft.jpg"
      },
      {
        "kind": { "cn": "企业荣誉", "en": "Honors" },
        "title": { "cn": "杰出投资价值企业", "en": "Outstanding Investment-Value Enterprise" },
        "detail": { "cn": "凭借全倾转 eVTOL 技术路线与清晰的商业化路径获评", "en": "Recognized for the full tilt-rotor eVTOL architecture and a clear commercialization path" },
        "date": "2026.09",
        "img": "img/news-award.jpg"
      },
      {
        "kind": { "cn": "重大项目经验", "en": "Flagship Programs" },
        "title": { "cn": "C919、J-20 等 30+ 型号经验", "en": "30+ Aircraft Programs incl. C919 & J-20" },
        "detail": { "cn": "团队长期服务于航空工业集团、中国商飞等单位", "en": "The team has long served AVIC, COMAC and other major aerospace organizations" },
        "img": "img/hero.jpg"
      },
      {
        "kind": { "cn": "融资里程碑", "en": "Funding Milestone" },
        "title": { "cn": "超亿元 Pre-A+ 轮融资", "en": "100M+ Pre-A+ Funding Round" },
        "detail": { "cn": "蚂蚁集团战略领投，加速适航取证与商业化布局", "en": "Strategically led by Ant Group to accelerate certification and commercialization" },
        "date": "2026.08",
        "img": "img/news-funding.jpg"
      }
    ],
    "proof": {
      "kind": { "cn": "飞行记录", "en": "Flight Record" },
      "title": { "cn": "上百架次安全飞行测试", "en": "100+ Safe Flight Tests" },
      "detail": { "cn": "从缩比验证机到全尺寸工程样机，鸿鹄系列已完成上百架次飞行测试，验证全倾转构型的工程可行性。", "en": "From scaled demonstrators to the full-size engineering prototype, the Honghu series has completed over a hundred test flights, proving the engineering feasibility of the full tilt-rotor architecture." },
      "img": "img/scene-1.jpg"
    }
  },
  "theme": {
    "body": {
      "stack": ""
    },
    "display": {
      "stack": ""
    },
    "num": {
      "stack": ""
    }
  }
}
