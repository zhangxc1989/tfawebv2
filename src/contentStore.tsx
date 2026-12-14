import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { DEFAULT_CONTENT, type SiteContent } from './content'

/**
 * 内容存储 v2
 * 加载优先级：内置默认值 → 服务器 /api/content（服务器部署时）→ content-override.json（静态分发时）
 *            → 本浏览器 localStorage 草稿（仅管理员在本机登录后叠加，用于预览）
 * 保存：服务器模式下登录后直接写入服务器（所有访客即时生效）；
 *       静态模式写入本浏览器 localStorage，并可导出 content-override.json 随站点分发。
 */

interface Store {
  content: SiteContent
  loaded: boolean
  /** 当前站点是否带后端服务（/api/content 可用） */
  serverMode: boolean
  /** 本机是否已登录管理员 */
  isAdmin: boolean
  /** 管理员令牌（用于调用上传等接口） */
  token: string
  /** 本浏览器是否存在未同步到服务器的本地草稿 */
  dirtyLocal: boolean
  login: (pwd: string) => Promise<boolean>
  logout: () => void
  /** 保存内容：服务器模式优先写服务器，否则写本地草稿。返回保存去向 */
  save: (c: SiteContent) => Promise<'server' | 'local'>
  /** 恢复出厂默认内容（服务器模式会同时覆盖服务器） */
  reset: () => Promise<'server' | 'local'>
  exportJSON: () => void
  importJSON: (text: string) => boolean
  /** 放弃本地草稿，重新加载（服务器/文件/默认）内容 */
  reload: () => void
}

const Ctx = createContext<Store | null>(null)
const LS_KEY = 'tf-content-v2'
const TOKEN_KEY = 'tf-admin-token'

/** 深度合并覆盖：override 中出现的字段覆盖 base；保证结构完整 */
function merge<T>(base: T, o: unknown): T {
  if (Array.isArray(base) || Array.isArray(o)) {
    // 数组：显式提供（含空数组 = 用户主动删空）一律以覆盖值为准
    return (Array.isArray(o) ? (o as T) : base) as T
  }
  if (base && typeof base === 'object') {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) }
    if (o && typeof o === 'object') {
      for (const [k, v] of Object.entries(o as Record<string, unknown>)) {
        if (k in out) out[k] = merge(out[k], v)
      }
    }
    return out as T
  }
  return (o === undefined || o === null ? base : (o as T)) as T
}

/**
 * 旧版配置迁移：货运构型过去是固定字段 cargoCabin，
 * 现在升级为与载人型一致的模块化板块 cargoSections。
 * 老配置文件（content-override.json / localStorage 草稿）无需手动改，自动转换。
 */
type LegacyCabin = Pick<SiteContent['cargoSections'][number], 'kicker' | 'title' | 'desc' | 'img'> & {
  points?: SiteContent['cargoSections'][number]['paras']
}
function mergeContent(base: SiteContent, o: unknown): SiteContent {
  const merged = merge(base, o)
  const raw = o && typeof o === 'object' ? (o as Record<string, unknown>) : null
  const legacy = raw?.cargoCabin as LegacyCabin | undefined
  const hasNewSections = Array.isArray(raw?.cargoSections) && (raw!.cargoSections as unknown[]).length > 0
  if (legacy && !hasNewSections) {
    merged.cargoSections = [{
      id: 'cargo-cabin',
      layout: 'split-left',
      kicker: legacy.kicker,
      title: legacy.title,
      desc: legacy.desc,
      paras: legacy.points ?? [],
      img: legacy.img,
    }]
  }
  /* 试验机图集旧版迁移：galImg/galCaption 固定字段 → gallery 列表第一项。
     关键：只对「旧数据」（raw 里根本没有 gallery 键）迁移；
     用户主动删空（raw.gallery = []）时绝不复活。 */
  const rawTech = raw?.tech as Record<string, unknown> | undefined
  if (rawTech && !Array.isArray(rawTech.gallery) && typeof rawTech.galImg === 'string' && rawTech.galImg) {
    merged.tech.gallery = [{
      img: rawTech.galImg,
      caption: (rawTech.galCaption as SiteContent['tech']['gallery'][number]['caption']) ?? { cn: '', en: '' },
    }]
  }
  /* 清理残留的旧字段，避免保存时再次写回数据文件 */
  delete (merged.tech as unknown as Record<string, unknown>).galImg
  delete (merged.tech as unknown as Record<string, unknown>).galCaption
  return merged
}

async function fetchJSON(url: string): Promise<unknown | null> {
  try {
    const r = await fetch(url, { cache: 'no-store' })
    const ct = r.headers.get('content-type') || ''
    if (!r.ok || !ct.includes('application/json')) return null
    return await r.json()
  } catch {
    return null
  }
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT)
  const [loaded, setLoaded] = useState(false)
  const [serverMode, setServerMode] = useState(false)
  const [token, setToken] = useState<string>(() => sessionStorage.getItem(TOKEN_KEY) || '')
  const [dirtyLocal, setDirtyLocal] = useState(false)

  const load = async (tk: string) => {
    // 1) 服务器模式探测：/api/content 返回 JSON（含 404 JSON）即视为带后端
    let base = DEFAULT_CONTENT
    let srv = false
    try {
      const r = await fetch('/api/content', { cache: 'no-store' })
      const ct = r.headers.get('content-type') || ''
      if (ct.includes('application/json')) {
        srv = true
        if (r.ok) {
          const j = (await r.json()) as { content?: unknown }
          if (j.content) base = mergeContent(DEFAULT_CONTENT, j.content)
        }
      }
    } catch { /* 无后端 */ }
    if (!srv) {
      // 2) 静态模式：尝试站点根目录的 content-override.json
      const file = await fetchJSON('content-override.json')
      if (file) base = mergeContent(DEFAULT_CONTENT, file)
    }
    setServerMode(srv)
    // 3) 本机草稿：静态模式下对所有访客本机生效；服务器模式仅管理员预览
    let dirty = false
    try {
      const local = localStorage.getItem(LS_KEY)
      if (local && (!srv || tk)) {
        base = mergeContent(base, JSON.parse(local))
        dirty = true
      }
    } catch { /* ignore */ }
    setDirtyLocal(dirty)
    setContent(base)
    setLoaded(true)
  }

  useEffect(() => {
    load(token)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const login = async (pwd: string) => {
    try {
      const r = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pwd }),
      })
      const ct = r.headers.get('content-type') || ''
      if (!r.ok || !ct.includes('application/json')) return false
      const d = (await r.json()) as { token?: string }
      if (!d.token) return false
      sessionStorage.setItem(TOKEN_KEY, d.token)
      setToken(d.token)
      await load(d.token)
      return true
    } catch {
      return false
    }
  }

  const logout = () => {
    sessionStorage.removeItem(TOKEN_KEY)
    setToken('')
    load('')
  }

  const putServer = async (c: SiteContent): Promise<boolean> => {
    try {
      const r = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(c),
      })
      return r.ok
    } catch {
      return false
    }
  }

  const save = async (c: SiteContent): Promise<'server' | 'local'> => {
    setContent(c)
    if (serverMode && token) {
      if (await putServer(c)) {
        localStorage.removeItem(LS_KEY)
        setDirtyLocal(false)
        return 'server'
      }
    }
    localStorage.setItem(LS_KEY, JSON.stringify(c))
    setDirtyLocal(true)
    return 'local'
  }

  const reset = async (): Promise<'server' | 'local'> => {
    localStorage.removeItem(LS_KEY)
    setDirtyLocal(false)
    setContent(DEFAULT_CONTENT)
    if (serverMode && token) {
      if (await putServer(DEFAULT_CONTENT)) return 'server'
    }
    return 'local'
  }

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'content-override.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const importJSON = (text: string) => {
    try {
      const o = JSON.parse(text)
      setContent(mergeContent(DEFAULT_CONTENT, o))
      return true
    } catch {
      return false
    }
  }

  const reload = () => {
    localStorage.removeItem(LS_KEY)
    setDirtyLocal(false)
    load(token)
  }

  return (
    <Ctx.Provider
      value={{
        content, loaded, serverMode, isAdmin: !!token, token, dirtyLocal,
        login, logout, save, reset, exportJSON, importJSON, reload,
      }}
    >
      {children}
    </Ctx.Provider>
  )
}

export function useContent(): Store {
  const s = useContext(Ctx)
  if (!s) throw new Error('useContent must be used within ContentProvider')
  return s
}
