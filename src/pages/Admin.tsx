import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useContent } from '../contentStore'
import type { Bi, NewsItem, ProductSection, SectionLayout, SiteContent } from '../content'
import { BODY_FONTS, DISPLAY_FONTS, NUM_FONTS, type FontPreset } from '../theme'
import Media from '../components/Media'
import type { FontSel } from '../content'
import { usePageMeta } from '../hooks/usePageMeta'

/* ================= 通用小组件 ================= */

const inputCls =
  'w-full bg-white border border-black/15 px-3 py-2.5 text-[13.5px] outline-none focus:border-[#14161a] transition-colors placeholder:text-black/30'

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[12px] tracking-wider text-[#4b4f57] mb-1.5">{label}</span>
      {children}
    </label>
  )
}

/** 单行文本 */
function S({ label, v, set }: { label: string; v: string; set: (x: string) => void }) {
  return (
    <Field label={label}>
      <input className={inputCls} value={v} onChange={(e) => set(e.target.value)} />
    </Field>
  )
}

/** 中英文双语文本（并排两栏；area=true 用多行） */
function BiF({ label, v, set, area = false, rows = 2 }: { label: string; v: Bi; set: (x: Bi) => void; area?: boolean; rows?: number }) {
  return (
    <div>
      <span className="block text-[12px] tracking-wider text-[#4b4f57] mb-1.5">{label}</span>
      <div className="grid md:grid-cols-2 gap-3">
        {area ? (
          <>
            <textarea rows={rows} className={`${inputCls} resize-y`} placeholder="中文" value={v.cn} onChange={(e) => set({ ...v, cn: e.target.value })} />
            <textarea rows={rows} className={`${inputCls} resize-y`} placeholder="English" value={v.en} onChange={(e) => set({ ...v, en: e.target.value })} />
          </>
        ) : (
          <>
            <input className={inputCls} placeholder="中文" value={v.cn} onChange={(e) => set({ ...v, cn: e.target.value })} />
            <input className={inputCls} placeholder="English" value={v.en} onChange={(e) => set({ ...v, en: e.target.value })} />
          </>
        )}
      </div>
      {/* 字体颜色：可选。默认继承页面配色；选了颜色立即生效，恢复默认点 × */}
      <div className="flex items-center gap-2 mt-1.5">
        <span className="text-[11px] text-[#4b4f57]">字体颜色</span>
        <input
          type="color"
          value={v.color || '#14161a'}
          onChange={(e) => set({ ...v, color: e.target.value })}
          className="w-7 h-7 p-0 border border-black/20 rounded cursor-pointer bg-white"
          title="选择字体颜色"
        />
        {v.color && (
          <>
            <span className="text-[11px] text-[#4b4f57]">{v.color}</span>
            <button
              type="button"
              onClick={() => set({ cn: v.cn, en: v.en })}
              title="恢复默认颜色"
              className="text-[11px] px-2 py-0.5 rounded-full border border-black/20 text-[#4b4f57] hover:border-black/50"
            >
              × 恢复默认
            </button>
          </>
        )}
      </div>
    </div>
  )
}

/** 段落数组（中英文分行对应，每段一行） */
function BiParas({ label, v, set, rows = 6 }: { label: string; v: Bi[]; set: (x: Bi[]) => void; rows?: number }) {
  const cn = v.map((p) => p.cn).join('\n')
  const en = v.map((p) => p.en).join('\n')
  const apply = (c: string, e: string) => {
    const cl = c.split('\n')
    const el = e.split('\n')
    const n = Math.max(cl.length, el.length)
    const out: Bi[] = []
    for (let i = 0; i < n; i++) {
      const pc = (cl[i] || '').trim()
      const pe = (el[i] || '').trim()
      if (pc || pe) out.push({ cn: pc, en: pe })
    }
    set(out)
  }
  return (
    <div>
      <span className="block text-[12px] tracking-wider text-[#4b4f57] mb-1.5">{label}（每段一行，中英文按行对应）</span>
      <div className="grid md:grid-cols-2 gap-3">
        <textarea rows={rows} className={`${inputCls} resize-y`} placeholder="中文段落" value={cn} onChange={(e) => apply(e.target.value, en)} />
        <textarea rows={rows} className={`${inputCls} resize-y`} placeholder="English paragraphs" value={en} onChange={(e) => apply(cn, e.target.value)} />
      </div>
    </div>
  )
}

/** 列表项卡片外壳（右上角删除按钮） */
function ItemCard({ title, onDel, onUp, onDown, children }: { title: string; onDel?: () => void; onUp?: () => void; onDown?: () => void; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-black/10 p-5 space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-[12px] tracking-[0.2em] text-[#4b4f57]">{title}</span>
        <div className="flex items-center gap-2">
          {onUp && (
            <button onClick={onUp} title="上移" className="text-[12px] px-3 py-1 rounded-full border border-black/20 hover:border-black/50">
              ↑ 上移
            </button>
          )}
          {onDown && (
            <button onClick={onDown} title="下移" className="text-[12px] px-3 py-1 rounded-full border border-black/20 hover:border-black/50">
              ↓ 下移
            </button>
          )}
          {onDel && (
            <button onClick={onDel} className="text-[12px] px-3 py-1 rounded-full border border-red-300 text-red-600 hover:bg-red-50">
              删除
            </button>
          )}
        </div>
      </div>
      {children}
    </div>
  )
}

function AddBtn({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="px-5 py-2.5 border border-dashed border-black/30 text-[13px] rounded-full hover:border-[#14161a] hover:bg-black/[0.03]">
      {label}
    </button>
  )
}

/** 字体选择器：预设 + 自定义 */
function FontPicker({ label, presets, value, set }: { label: string; presets: FontPreset[]; value: FontSel; set: (f: FontSel) => void }) {
  const matched = presets.findIndex((p) => p.stack === (value.stack || '') && (p.url || '') === (value.url || ''))
  const isCustom = matched === -1
  return (
    <div className="bg-white border border-black/10 p-5">
      <span className="block text-[12px] tracking-wider text-[#4b4f57] mb-2">{label}</span>
      <select
        className={inputCls}
        value={isCustom ? '__custom' : String(matched)}
        onChange={(e) => {
          if (e.target.value === '__custom') set({ stack: value.stack || '"Noto Sans SC", sans-serif', url: value.url || '' })
          else set({ stack: presets[Number(e.target.value)].stack, url: presets[Number(e.target.value)].url })
        }}
      >
        {presets.map((p, i) => (
          <option key={i} value={i}>{p.label}</option>
        ))}
        <option value="__custom">自定义…</option>
      </select>
      {isCustom && (
        <div className="mt-3 space-y-3">
          <Field label="字体族（CSS font-family 值）">
            <input className={inputCls} value={value.stack} onChange={(e) => set({ ...value, stack: e.target.value })} placeholder='"Noto Sans SC", "Microsoft YaHei", sans-serif' />
          </Field>
          <Field label="网络字体样式表地址（可选，如公司内网或镜像的 CSS 链接）">
            <input className={inputCls} value={value.url || ''} onChange={(e) => set({ ...value, url: e.target.value })} placeholder="https://…/css2?family=…" />
          </Field>
        </div>
      )}
      <p className="mt-3 text-[13px] text-[#4b4f57]" style={value.stack ? { fontFamily: value.stack } : undefined}>
        预览：华羽先翔 鸿鹄 eVTOL 0123456789 · TransFuture Aviation
      </p>
    </div>
  )
}

/* ================= 图片选项与上传 ================= */
import { PUBLIC_ASSETS } from 'virtual:public-assets'

/** 图片字段：预览 + 选择已有图片 + 上传新图片（服务器模式） */
function ImageField({ v, set }: { v: string; set: (x: string) => void }) {
  const { serverMode, token } = useContent()
  const [uploads, setUploads] = useState<string[]>([])
  const [assets, setAssets] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  // 实时扫描：public/ 目录 + 已上传文件。挂载、点开下拉、切回页面时都会刷新。
  // 静态模式也尝试扫 /api/assets（服务器模式下与磁盘实时同步；构建产物含 PUBLIC_ASSETS 快照兜底）
  const refresh = useCallback(() => {
    if (token) {
      fetch('/api/uploads', { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => d?.files && setUploads(d.files))
        .catch(() => {})
    }
    fetch('/api/assets')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.files && setAssets(d.files))
      .catch(() => {})
  }, [token])

  useEffect(() => { refresh() }, [refresh, busy])
  useEffect(() => {
    const onFocus = () => refresh()
    window.addEventListener('focus', onFocus)
    return () => window.removeEventListener('focus', onFocus)
  }, [refresh])

  const options = [...new Set([...(assets.length ? assets : PUBLIC_ASSETS), ...uploads, ...(v ? [v] : [])])]

  const doUpload = async (f: File) => {
    setBusy(true)
    setErr('')
    try {
      const r = await fetch(`/api/upload?name=${encodeURIComponent(f.name)}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/octet-stream' },
        body: f,
      })
      const d = await r.json()
      if (r.ok && d.path) set(d.path)
      else setErr(d.error || '上传失败')
    } catch {
      setErr('上传失败：网络错误')
    }
    setBusy(false)
  }

  return (
    <div>
      <div className="flex items-center gap-3">
        {v ? (
          <Media src={v} alt="" className="h-[44px] w-[72px] object-cover border border-black/10 bg-white flex-none" />
        ) : (
          <span className="h-[44px] w-[72px] grid place-items-center border border-dashed border-black/20 text-[11px] text-black/30 flex-none">无图</span>
        )}
        <select className={inputCls} value={v} onFocus={refresh} onMouseDown={refresh} onChange={(e) => set(e.target.value)}>
          <option value="">（不设置图片）</option>
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <button
          type="button"
          disabled={busy || !serverMode}
          title={serverMode ? '上传新图片或视频到服务器' : '静态模式下无法上传文件，部署到服务器（npm start / Docker）后可用'}
          onClick={() => serverMode && fileRef.current?.click()}
          className={`flex-none px-4 py-2.5 text-[12.5px] rounded-full whitespace-nowrap ${
            serverMode
              ? 'bg-[#14161a] text-white hover:opacity-85 disabled:opacity-50'
              : 'bg-black/[0.06] text-black/35 cursor-not-allowed'
          }`}
        >
          {busy ? '上传中…' : serverMode ? '上传图片/视频' : '上传（需服务器模式）'}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml,video/mp4,video/webm,video/quicktime"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) doUpload(f)
            e.target.value = ''
          }}
        />
      </div>
      <input
        className={`${inputCls} mt-2`}
        value={v}
        onChange={(e) => set(e.target.value)}
        placeholder="也可直接填写图片路径，如 img/certificate-01.jpg（自己放入 img/ 目录后填这里）"
      />
      {err && <p className="mt-1.5 text-[12px] text-red-600">{err}</p>}
      {!serverMode && <p className="mt-1.5 text-[11.5px] text-[#4b4f57]/70">静态模式：自己添加的图片先放进网站 img/ 目录，再在上方选择或直接填写路径；部署服务器后可点「上传图片/视频」直接上传（mp4/webm，建议 10MB 内短片循环）。</p>}
    </div>
  )
}

/* ================= 标签页定义 ================= */
const TABS = [
  ['font', '字体与外观'],
  ['nav', '导航 / 页脚'],
  ['home', '首页'],
  ['product', '产品中心'],
  ['tech', '核心技术'],
  ['credentials', '资质与专利'],
  ['about', '关于我们'],
  ['news', '新闻动态'],
  ['investors', '投资机构'],
  ['downloads', '资料下载'],
  ['contact', '联系我们'],
] as const
type TabId = (typeof TABS)[number][0]

/* ================= 主组件 ================= */
export default function Admin() {
  usePageMeta()
  const { content, loaded, serverMode, isAdmin, dirtyLocal, login, logout, save, reset, exportJSON, importJSON } = useContent()
  const [draft, setDraft] = useState<SiteContent | null>(null)
  const [tab, setTab] = useState<TabId>('font')
  const [msg, setMsg] = useState('')
  const [pwd, setPwd] = useState('')
  const [saving, setSaving] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const flash = (t: string) => {
    setMsg(t)
    setTimeout(() => setMsg(''), 3500)
  }

  if (!loaded) {
    return <div className="min-h-screen grid place-items-center text-[#4b4f57]">加载中…</div>
  }

  /* ---------- 登录门（服务器模式） ---------- */
  if (serverMode && !isAdmin) {
    return (
      <main className="min-h-screen bg-[#f4f3ee] grid place-items-center px-6">
        <div className="w-full max-w-[400px] bg-white border border-black/10 p-10">
          <img src="img/logo-ink.png" alt="TransFuture" className="h-[34px] w-auto" />
          <h1 className="mt-6 text-[20px] font-semibold">内容管理后台</h1>
          <p className="mt-2 text-[13px] text-[#4b4f57]">请输入管理员密码（部署时在服务器环境变量 ADMIN_PASSWORD 中设置）</p>
          <form
            className="mt-6 space-y-4"
            onSubmit={async (e) => {
              e.preventDefault()
              const ok = await login(pwd)
              if (!ok) flash('密码错误或服务器不可用')
            }}
          >
            <input type="password" autoFocus className={inputCls} placeholder="管理员密码" value={pwd} onChange={(e) => setPwd(e.target.value)} />
            <button type="submit" className="w-full py-3 bg-[#14161a] text-white text-[14px] rounded-full hover:opacity-85">登 录</button>
          </form>
          {msg && <p className="mt-4 text-[13px] text-red-600">{msg}</p>}
          <Link to="/" className="mt-6 inline-block text-[12.5px] text-[#4b4f57] hover:text-[#14161a]">← 返回网站首页</Link>
        </div>
      </main>
    )
  }

  /* ---------- 编辑状态 ---------- */
  const d = draft ?? content
  const dirty = draft !== null
  /** 以可变方式编辑草稿 */
  const edit = (fn: (x: SiteContent) => void) => {
    const next = structuredClone(d)
    fn(next)
    setDraft(next)
  }

  const doSave = async () => {
    setSaving(true)
    const where = await save(d)
    setSaving(false)
    setDraft(null)
    flash(where === 'server' ? '已保存到服务器，所有访客即时生效' : '已保存到本浏览器；点「导出配置文件」可分发给所有人')
  }

  const doReset = async () => {
    if (!confirm('确定恢复出厂默认内容？所有修改将丢失。')) return
    const where = await reset()
    setDraft(null)
    flash(where === 'server' ? '服务器内容已恢复默认' : '本浏览器内容已恢复默认')
  }

  return (
    <main className="min-h-screen bg-[#f4f3ee] text-[#14161a] pb-32">
      {/* 顶栏 */}
      <header className="sticky top-0 z-40 bg-[#0d1015] text-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10 h-[64px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <img src="img/logo-white.png" alt="TransFuture" className="h-[28px] w-auto" />
            <span className="text-[14px] tracking-widest font-medium whitespace-nowrap">内容管理后台</span>
            <span className={`hidden md:inline-block text-[11px] px-2.5 py-1 rounded-full ${serverMode ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
              {serverMode ? '服务器模式 · 保存即全员生效' : '静态模式 · 需导出配置文件分发'}
            </span>
            {dirtyLocal && <span className="hidden md:inline-block text-[11px] px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300">本机有草稿</span>}
          </div>
          <div className="flex items-center gap-2.5 text-[12.5px] whitespace-nowrap">
            <button onClick={exportJSON} className="px-4 py-2 rounded-full border border-white/30 hover:bg-white/10">导出配置</button>
            <button onClick={() => fileRef.current?.click()} className="px-4 py-2 rounded-full border border-white/30 hover:bg-white/10">导入配置</button>
            <input
              ref={fileRef}
              type="file"
              accept=".json"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0]
                if (!f) return
                const text = await f.text()
                if (importJSON(text)) {
                  setDraft(null)
                  flash('导入成功，记得点「保存更改」使其生效')
                } else flash('导入失败：不是有效的配置文件')
                e.target.value = ''
              }}
            />
            <button onClick={doReset} className="px-4 py-2 rounded-full border border-white/30 hover:bg-white/10">恢复默认</button>
            {serverMode && isAdmin && (
              <button onClick={logout} className="px-4 py-2 rounded-full border border-white/30 hover:bg-white/10">退出登录</button>
            )}
            <Link to="/" className="px-4 py-2 rounded-full bg-white text-[#14161a] hover:opacity-85">查看网站 →</Link>
          </div>
        </div>
      </header>

      {/* 使用说明 */}
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 mt-8">
        <div className="bg-white border border-black/10 p-5 text-[13px] leading-relaxed text-[#4b4f57]">
          <strong className="text-[#14161a]">使用说明</strong>
          {serverMode ? (
            <ol className="list-decimal ml-5 mt-2 space-y-1">
              <li>左侧选择模块，修改任意文字 / 参数 / 字体，改完点底部「保存更改」——直接写入服务器，<strong>所有访客立即看到</strong>。</li>
              <li>「导出配置」可备份全部内容为 JSON 文件；「导入配置」可整体还原。</li>
              <li>所有图片位（首屏大图、板块背景、新闻配图、Logo 等）都可直接点「上传图片/视频」更换；上传 mp4/webm 视频后，该位置自动变为循环播放的静音背景视频。</li>
            </ol>
          ) : (
            <ol className="list-decimal ml-5 mt-2 space-y-1">
              <li>当前为静态模式（未检测到后端服务）：修改先保存在<strong>本浏览器</strong>，立即可以预览。</li>
              <li>要让所有人看到：点「导出配置」得到 <code className="bg-black/5 px-1 rounded">content-override.json</code>，放进网站根目录（与 index.html 同层）即可，无需改代码。</li>
              <li>部署到公司服务器（node server/index.mjs 或 Docker）后自动切换为服务器模式，后台直接保存即全员生效。</li>
              <li>自己添加图片：把图片文件放进网站 <code className="bg-black/5 px-1 rounded">img/</code> 目录，在任意图片位直接填写路径（如 <code className="bg-black/5 px-1 rounded">img/my-cert.jpg</code>）即可，无需改代码。</li>
            </ol>
          )}
        </div>
      </div>

      {/* 主体：左侧模块导航 + 右侧编辑区 */}
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 mt-8 grid lg:grid-cols-[200px_1fr] gap-8 items-start">
        <nav className="lg:sticky lg:top-[88px] flex lg:flex-col flex-wrap gap-1.5">
          {TABS.map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`text-left px-4 py-2.5 text-[13px] rounded-lg transition-colors ${tab === id ? 'bg-[#14161a] text-white font-medium' : 'bg-white border border-black/10 hover:border-black/30'}`}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="space-y-5 min-w-0">
          {tab === 'font' && <TabFont d={d} edit={edit} />}
          {tab === 'nav' && <TabNav d={d} edit={edit} />}
          {tab === 'home' && <TabHome d={d} edit={edit} />}
          {tab === 'product' && <TabProduct d={d} edit={edit} />}
          {tab === 'tech' && <TabTech d={d} edit={edit} />}
          {tab === 'credentials' && <TabCredentials d={d} edit={edit} />}
          {tab === 'about' && <TabAbout d={d} edit={edit} />}
          {tab === 'news' && <TabNews d={d} edit={edit} />}
          {tab === 'investors' && <TabInvestors d={d} edit={edit} />}
          {tab === 'downloads' && <TabDownloads d={d} edit={edit} />}
          {tab === 'contact' && <TabContact d={d} edit={edit} />}
        </div>
      </div>

      {/* 底部保存栏 */}
      {dirty && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#14161a] text-white shadow-[0_-8px_30px_rgba(0,0,0,0.25)]">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10 h-[68px] flex items-center justify-between">
            <span className="text-[13px] text-white/70">有未保存的更改</span>
            <div className="flex items-center gap-3">
              <button onClick={() => setDraft(null)} className="px-5 py-2.5 text-[13px] rounded-full border border-white/30 hover:bg-white/10">
                放弃更改
              </button>
              <button onClick={doSave} disabled={saving} className="px-7 py-2.5 text-[13.5px] rounded-full bg-white text-[#14161a] font-medium hover:opacity-85 disabled:opacity-50">
                {saving ? '保存中…' : '保存更改'}
              </button>
            </div>
          </div>
        </div>
      )}

      {msg && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-[#14161a] text-white text-[13px] px-6 py-3 rounded-full shadow-xl">
          {msg}
        </div>
      )}
    </main>
  )
}

/* ================= 类型工具 ================= */
type Edit = (fn: (x: SiteContent) => void) => void

/** 交换数组中相邻两项，用于列表上移 / 下移 */
function swap<T>(arr: T[], i: number, j: number) {
  const t = arr[i]
  arr[i] = arr[j]
  arr[j] = t
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-[17px] font-semibold pt-2">{children}</h2>
}

/** 层级折叠分组：1 大块 / 2 型号 / 3 参数规格·应用场景 */
function Group({ label, depth = 1, children, defaultOpen = true }: {
  label: string
  depth?: number
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  const accent = depth === 1
    ? 'border-[#14161a] bg-[#14161a] text-white'
    : depth === 2
      ? 'border-black/30 bg-[#eae8e1]'
      : 'border-black/15 bg-white'
  return (
    <div className="mb-6" style={{ marginLeft: (depth - 1) * 14 }}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center gap-2.5 border-l-4 ${accent} px-3.5 py-2.5 rounded-r text-left`}
      >
        <span className="text-[10px] opacity-60">{open ? '▼' : '▶'}</span>
        <span className={depth === 1 ? 'text-[15px] font-bold' : depth === 2 ? 'text-[14px] font-semibold' : 'text-[13px] font-medium'}>
          {label}
        </span>
      </button>
      {open && <div className="pt-4 pl-1">{children}</div>}
    </div>
  )
}

/** 模块化自定义板块编辑器：载人型 / 载货型共用，支持增删、排序、版式切换 */
function ModularSectionsEditor({
  sections,
  edit,
  title,
  hint,
}: {
  sections: ProductSection[]
  edit: (fn: (arr: ProductSection[]) => void) => void
  title?: string
  hint?: string
}) {
  return (
    <>
      <SectionTitle>{title ?? '自定义板块（模块化 · 显示在性能参数之后）'}</SectionTitle>
      <p className="text-[13px] text-[#4b4f57] leading-relaxed">
        {hint ?? '支持任意数量的自定义板块，可增删、排序，并选择版式（图文左 / 图文右 / 全幅横幅 / 纯文字 / 卡片阵列）。「链接标识」用于页面内锚点定位，例如 #/product 页面内跳转到 sec-cabin。'}
      </p>
      <div className="space-y-4">
        {sections.map((sec, i) => (
          <ItemCard
            key={sec.id + i}
            title={`板块 ${i + 1} · ${sec.title.cn || sec.id}`}
            onDel={() => { if (confirm(`删除板块「${sec.title.cn || sec.id}」？`)) edit((arr) => { arr.splice(i, 1) }) }}
            onUp={i > 0 ? () => edit((arr) => { const a = arr;[a[i - 1], a[i]] = [a[i], a[i - 1]] }) : undefined}
            onDown={i < sections.length - 1 ? () => edit((arr) => { const a = arr;[a[i], a[i + 1]] = [a[i + 1], a[i]] }) : undefined}
          >
            <div className="grid md:grid-cols-2 gap-3">
              <Field label="版式">
                <select className={inputCls} value={sec.layout} onChange={(e) => edit((arr) => { arr[i].layout = e.target.value as SectionLayout })}>
                  <option value="split-right">图文分栏 · 文在左图在右</option>
                  <option value="split-left">图文分栏 · 图在左文在右</option>
                  <option value="banner">全幅横幅（大图背景 + 文字压图）</option>
                  <option value="cards">卡片阵列（如舱内布局的多种构型）</option>
                  <option value="text">纯文字（无图）</option>
                </select>
              </Field>
              <S label="链接标识（英文小写，如 cabin）" v={sec.id} set={(v) => edit((arr) => { arr[i].id = v.replace(/[^a-z0-9-]/gi, '').toLowerCase() || `sec-${i + 1}` })} />
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              <BiF label="小字标签（可留空）" v={sec.kicker} set={(b) => edit((arr) => { arr[i].kicker = b })} />
              <BiF label="一句话概述（可留空）" v={sec.desc} set={(b) => edit((arr) => { arr[i].desc = b })} />
            </div>
            <BiF label="板块标题" v={sec.title} set={(b) => edit((arr) => { arr[i].title = b })} />
            <BiParas label="正文段落（每行一段，中英文一一对应）" v={sec.paras} set={(arr2) => edit((arr) => { arr[i].paras = arr2 })} />
            {sec.layout === 'cards' && (
              <div className="space-y-3">
                <span className="block text-[12px] tracking-wider text-[#4b4f57]">卡片列表（建议 4 张以内，每行 4 列排列）</span>
                {(sec.items ?? []).map((card, ci) => (
                  <ItemCard
                    key={ci}
                    title={`卡片 ${ci + 1} · ${card.title.cn || '未命名'}`}
                    onDel={() => edit((arr) => { arr[i].items!.splice(ci, 1) })}
                    onUp={ci > 0 ? () => edit((arr) => { const a = arr[i].items!;[a[ci - 1], a[ci]] = [a[ci], a[ci - 1]] }) : undefined}
                    onDown={ci < (sec.items?.length ?? 0) - 1 ? () => edit((arr) => { const a = arr[i].items!;[a[ci], a[ci + 1]] = [a[ci + 1], a[ci]] }) : undefined}
                  >
                    <Field label="卡片配图"><ImageField v={card.img} set={(v) => edit((arr) => { arr[i].items![ci].img = v })} /></Field>
                    <BiF label="卡片标题" v={card.title} set={(b) => edit((arr) => { arr[i].items![ci].title = b })} />
                    <BiParas label="要点列表（每行一条，中英文一一对应）" rows={5} v={card.points} set={(pts) => edit((arr) => { arr[i].items![ci].points = pts })} />
                  </ItemCard>
                ))}
                <AddBtn label="+ 新增卡片" onClick={() => edit((arr) => {
                  const sec2 = arr[i]
                  if (!sec2.items) sec2.items = []
                  sec2.items.push({ img: '', title: { cn: '新卡片', en: 'New Card' }, points: [] })
                })} />
              </div>
            )}
            {sec.layout !== 'text' && sec.layout !== 'cards' && (
              <>
                <Field label="配图（也可上传 mp4 视频）"><ImageField v={sec.img} set={(v) => edit((arr) => { arr[i].img = v })} /></Field>
                <BiF label="图片说明文字（可留空）" v={sec.caption ?? { cn: '', en: '' }} set={(b) => edit((arr) => { arr[i].caption = b.cn || b.en ? b : undefined })} />
              </>
            )}
          </ItemCard>
        ))}
        <AddBtn label="+ 新增自定义板块" onClick={() => edit((arr) => {
          arr.push({
            id: `sec-${Date.now().toString(36)}`,
            layout: 'split-right',
            kicker: { cn: '', en: '' },
            title: { cn: '新板块', en: 'New Section' },
            desc: { cn: '', en: '' },
            paras: [],
            img: 'img/aircraft.jpg',
          })
        })} />
      </div>
    </>
  )
}

/* ================= 字体与外观 ================= */
function TabFont({ d, edit }: { d: SiteContent; edit: Edit }) {
  return (
    <>
      <SectionTitle>全站字体设置</SectionTitle>
      <p className="text-[13px] text-[#4b4f57] leading-relaxed">
        分别控制正文（含中文）、标题、数字（参数 / 年份等大数字）的字体。所有预设均为 <strong>SIL OFL 开源协议的免费字体，可自由商用，无版权风险</strong>。网络字体走谷歌国内镜像（fonts.googleapis.cn），国内外均可加载；也可选择「自定义」填入任意免费字体族和公司内网字体地址。
      </p>
      <FontPicker label="正文字体（中文 / 段落 / 按钮）" presets={BODY_FONTS} value={d.theme.body} set={(f) => edit((x) => { x.theme.body = f })} />
      <FontPicker label="标题字体（各级大标题）" presets={DISPLAY_FONTS} value={d.theme.display} set={(f) => edit((x) => { x.theme.display = f })} />
      <FontPicker label="数字字体（性能参数 / 年份 / 编号）" presets={NUM_FONTS} value={d.theme.num} set={(f) => edit((x) => { x.theme.num = f })} />
    </>
  )
}

/* ================= 导航 / 页脚 / 通用 ================= */
function TabNav({ d, edit }: { d: SiteContent; edit: Edit }) {
  const N = d.nav
  return (
    <>
      <SectionTitle>品牌标识（Logo）</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <Field label="深色 Logo（浅色背景页用）"><ImageField v={d.site.logoInk} set={(v) => edit((x) => { x.site.logoInk = v })} /></Field>
        <Field label="白色 Logo（首页首屏 / 页脚用）"><ImageField v={d.site.logoWhite} set={(v) => edit((x) => { x.site.logoWhite = v })} /></Field>
      </div>
      <SectionTitle>顶部导航</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="导航 · 首页" v={N.home} set={(b) => edit((x) => { x.nav.home = b })} />
        <BiF label="导航 · 产品中心" v={N.product} set={(b) => edit((x) => { x.nav.product = b })} />
        <BiF label="导航 · 核心技术" v={N.tech} set={(b) => edit((x) => { x.nav.tech = b })} />
        <BiF label="导航 · 关于我们" v={N.about} set={(b) => edit((x) => { x.nav.about = b })} />
        <BiF label="导航 · 新闻动态" v={N.news} set={(b) => edit((x) => { x.nav.news = b })} />
        <BiF label="导航 · 资料下载" v={N.downloads} set={(b) => edit((x) => { x.nav.downloads = b })} />
        <BiF label="导航 · 联系我们" v={N.contact} set={(b) => edit((x) => { x.nav.contact = b })} />
      </div>
      <SectionTitle>产品中心下拉子菜单</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="子菜单 · 产品概览" v={N.sub.overview} set={(b) => edit((x) => { x.nav.sub.overview = b })} />
        <BiF label="子菜单 · 设计特点" v={N.sub.features} set={(b) => edit((x) => { x.nav.sub.features = b })} />
        <BiF label="子菜单 · 性能参数" v={N.sub.specs} set={(b) => edit((x) => { x.nav.sub.specs = b })} />
        <BiF label="子菜单 · 应用场景" v={N.sub.scenes} set={(b) => edit((x) => { x.nav.sub.scenes = b })} />
      </div>
      <SectionTitle>页脚</SectionTitle>
      <div className="space-y-4">
        <BiF label="页脚品牌口号" v={d.ui.footerSlogan} set={(b) => edit((x) => { x.ui.footerSlogan = b })} />
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
          <BiF label="版权信息" v={d.ui.copyright} set={(b) => edit((x) => { x.ui.copyright = b })} />
          <BiF label="ICP 备案号" v={d.ui.icp} set={(b) => edit((x) => { x.ui.icp = b })} />
          <BiF label="「网站导航」标题" v={d.ui.quickNav} set={(b) => edit((x) => { x.ui.quickNav = b })} />
          <BiF label="「联系我们」标题" v={d.ui.contactUs} set={(b) => edit((x) => { x.ui.contactUs = b })} />
          <BiF label="页脚管理入口文字" v={d.ui.adminLink} set={(b) => edit((x) => { x.ui.adminLink = b })} />
          <BiF label="「公司地址」标题" v={d.ui.addrLabel} set={(b) => edit((x) => { x.ui.addrLabel = b })} />
        </div>
        <BiF label="「关注我们」标题" v={d.social.title} set={(b) => edit((x) => { x.social.title = b })} />
      </div>
      <SectionTitle>页脚社媒二维码（微信、抖音等，可增删排序；不上传图片则前台显示占位框）</SectionTitle>
      {d.social.list.map((s, i) => (
        <ItemCard
          key={i}
          title={`二维码 ${i + 1}`}
          onDel={() => edit((x) => { x.social.list.splice(i, 1) })}
          onUp={i > 0 ? () => edit((x) => { const t = x.social.list[i - 1]; x.social.list[i - 1] = x.social.list[i]; x.social.list[i] = t }) : undefined}
          onDown={i < d.social.list.length - 1 ? () => edit((x) => { const t = x.social.list[i + 1]; x.social.list[i + 1] = x.social.list[i]; x.social.list[i] = t }) : undefined}
        >
          <Field label="二维码图片"><ImageField v={s.img} set={(v) => edit((x) => { x.social.list[i].img = v })} /></Field>
          <div className="grid md:grid-cols-2 gap-3">
            <BiF label="平台名称（如 公众号 /WeChat Official Accounts）" v={s.name} set={(b) => edit((x) => { x.social.list[i].name = b })} />
            <BiF label="下方小字（如 扫码关注）" v={s.sub} set={(b) => edit((x) => { x.social.list[i].sub = b })} />
          </div>
        </ItemCard>
      ))}
      <AddBtn label="+ 新增二维码" onClick={() => edit((x) => {
        x.social.list.push({ img: '', name: { cn: '新平台', en: 'New Platform' }, sub: { cn: '扫码关注', en: 'Scan to follow' } })
      })} />
      <SectionTitle>通用按钮 / 提示文案</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="了解更多" v={d.ui.learnMore} set={(b) => edit((x) => { x.ui.learnMore = b })} />
        <BiF label="阅读全文" v={d.ui.readMore} set={(b) => edit((x) => { x.ui.readMore = b })} />
        <BiF label="返回产品中心" v={d.ui.backProduct} set={(b) => edit((x) => { x.ui.backProduct = b })} />
        <BiF label="返回新闻列表" v={d.ui.backNews} set={(b) => edit((x) => { x.ui.backNews = b })} />
        <BiF label="联系获取资料" v={d.ui.getFile} set={(b) => edit((x) => { x.ui.getFile = b })} />
        <BiF label="查看专题" v={d.viewFeature} set={(b) => edit((x) => { x.viewFeature = b })} />
      </div>
    </>
  )
}

/* ================= 首页（当前 V2 滚动叙事版） ================= */
function TabHome({ d, edit }: { d: SiteContent; edit: Edit }) {
  const H = d.homeV2
  return (
    <>
      <p className="text-[13px] text-[#4b4f57] leading-relaxed">
        当前首页为滚动叙事版。页头（导航）与页尾（页脚）在「导航 / 页脚」页签修改，这里只管首页主体。
        所有文案均为中英文双语，切换网站语言即时生效。
      </p>

      <SectionTitle>首屏 Hero</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="主标题" v={H.hero.title} set={(b) => edit((x) => { x.homeV2.hero.title = b })} />
        <BiF label="副标题" v={H.hero.description} set={(b) => edit((x) => { x.homeV2.hero.description = b })} />
        <BiF label="按钮文字" v={H.hero.cta} set={(b) => edit((x) => { x.homeV2.hero.cta = b })} />
        <BiF label="向下提示" v={H.hero.scrollCue} set={(b) => edit((x) => { x.homeV2.hero.scrollCue = b })} />
        <BiF label="探索提示" v={H.hero.scrollText} set={(b) => edit((x) => { x.homeV2.hero.scrollText = b })} />
        <BiF label="亮点区无障碍标题" v={H.hero.highlightsAria} set={(b) => edit((x) => { x.homeV2.hero.highlightsAria = b })} />
      </div>
      <Field label="首屏背景视频（mp4 / webm）"><ImageField v={H.hero.video} set={(v) => edit((x) => { x.homeV2.hero.video = v })} /></Field>

      <SectionTitle>首屏亮点（滚动逐张出现）</SectionTitle>
      <p className="text-[12.5px] text-[#4b4f57]">数量可增删、可排序，动画会按顺序逐张揭示。图标名为 Material Symbols 图标名（如 travel、mode_fan）。</p>
      {H.hero.highlights.map((item, i) => (
        <ItemCard
          key={i}
          title={`亮点 ${i + 1}`}
          onDel={() => edit((x) => { x.homeV2.hero.highlights.splice(i, 1) })}
          onUp={i > 0 ? () => edit((x) => { swap(x.homeV2.hero.highlights, i, i - 1) }) : undefined}
          onDown={i < H.hero.highlights.length - 1 ? () => edit((x) => { swap(x.homeV2.hero.highlights, i, i + 1) }) : undefined}
        >
          <S label="图标名" v={item.icon} set={(v) => edit((x) => { x.homeV2.hero.highlights[i].icon = v })} />
          <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
            <BiF label="小标签" v={item.label} set={(b) => edit((x) => { x.homeV2.hero.highlights[i].label = b })} />
            <BiF label="标题" v={item.title} set={(b) => edit((x) => { x.homeV2.hero.highlights[i].title = b })} />
          </div>
          <BiF label="描述" area rows={3} v={item.description} set={(b) => edit((x) => { x.homeV2.hero.highlights[i].description = b })} />
          <BiF label="链接文字" v={item.linkText} set={(b) => edit((x) => { x.homeV2.hero.highlights[i].linkText = b })} />
        </ItemCard>
      ))}
      <button
        type="button"
        onClick={() => edit((x) => { x.homeV2.hero.highlights.push({ icon: 'travel', label: { cn: '', en: '' }, title: { cn: '', en: '' }, description: { cn: '', en: '' }, linkText: { cn: '', en: '' } }) })}
        className="text-[13px] px-4 py-2 rounded-full border border-black/20 hover:border-black/50"
      >＋ 添加亮点</button>

      <SectionTitle>大字引言</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="主文案" v={H.intro.title} set={(b) => edit((x) => { x.homeV2.intro.title = b })} />
        <BiF label="说明文字" area v={H.intro.description} set={(b) => edit((x) => { x.homeV2.intro.description = b })} />
      </div>

      <SectionTitle>航线预览</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="板块无障碍标题" v={H.routes.ariaLabel} set={(b) => edit((x) => { x.homeV2.routes.ariaLabel = b })} />
        <BiF label="进度条无障碍标题" v={H.routes.progressLabel} set={(b) => edit((x) => { x.homeV2.routes.progressLabel = b })} />
        <BiF label="分钟单位" v={H.routes.minuteUnit} set={(b) => edit((x) => { x.homeV2.routes.minuteUnit = b })} />
        <BiF label="距离单位" v={H.routes.distanceUnit} set={(b) => edit((x) => { x.homeV2.routes.distanceUnit = b })} />
      </div>
      {H.routes.list.map((item, i) => (
        <ItemCard
          key={i}
          title={`航线 ${i + 1}`}
          onDel={() => edit((x) => { x.homeV2.routes.list.splice(i, 1) })}
          onUp={i > 0 ? () => edit((x) => { swap(x.homeV2.routes.list, i, i - 1) }) : undefined}
          onDown={i < H.routes.list.length - 1 ? () => edit((x) => { swap(x.homeV2.routes.list, i, i + 1) }) : undefined}
        >
          <BiF label="航线名称" v={item.title} set={(b) => edit((x) => { x.homeV2.routes.list[i].title = b })} />
          <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
            <Field label="地图底图"><ImageField v={item.map} set={(v) => edit((x) => { x.homeV2.routes.list[i].map = v })} /></Field>
            <Field label="App 预览图"><ImageField v={item.app} set={(v) => edit((x) => { x.homeV2.routes.list[i].app = v })} /></Field>
            <BiF label="起点名称" v={item.originLabel} set={(b) => edit((x) => { x.homeV2.routes.list[i].originLabel = b })} />
            <BiF label="终点名称" v={item.destinationLabel} set={(b) => edit((x) => { x.homeV2.routes.list[i].destinationLabel = b })} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4">
            <S label="飞行分钟数" v={String(item.minutes)} set={(v) => edit((x) => { x.homeV2.routes.list[i].minutes = Number(v) || 0 })} />
            <S label="距离数值" v={String(item.distanceKm)} set={(v) => edit((x) => { x.homeV2.routes.list[i].distanceKm = Number(v) || 0 })} />
          </div>
          <Group label="高级：地图坐标（底图 3628 × 2721）" depth={2} defaultOpen={false}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4">
              <S label="起点 X" v={String(item.origin.x)} set={(v) => edit((x) => { x.homeV2.routes.list[i].origin.x = Number(v) || 0 })} />
              <S label="起点 Y" v={String(item.origin.y)} set={(v) => edit((x) => { x.homeV2.routes.list[i].origin.y = Number(v) || 0 })} />
              <S label="终点 X" v={String(item.destination.x)} set={(v) => edit((x) => { x.homeV2.routes.list[i].destination.x = Number(v) || 0 })} />
              <S label="终点 Y" v={String(item.destination.y)} set={(v) => edit((x) => { x.homeV2.routes.list[i].destination.y = Number(v) || 0 })} />
            </div>
          </Group>
        </ItemCard>
      ))}
      <button
        type="button"
        onClick={() => edit((x) => { x.homeV2.routes.list.push({
          title: { cn: '', en: '' }, map: '', app: '',
          origin: { x: 1814, y: 1360 }, destination: { x: 1814, y: 1360 },
          originLabel: { cn: '', en: '' }, destinationLabel: { cn: '', en: '' },
          minutes: 30, distanceKm: 100,
        }) })}
        className="text-[13px] px-4 py-2 rounded-full border border-black/20 hover:border-black/50"
      >＋ 添加航线</button>

      <SectionTitle>全倾转序列帧</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="小标签" v={H.fullTilt.chip} set={(b) => edit((x) => { x.homeV2.fullTilt.chip = b })} />
        <BiF label="章节标题" v={H.fullTilt.chapterTitle} set={(b) => edit((x) => { x.homeV2.fullTilt.chapterTitle = b })} />
        <BiF label="阶段前缀（如「阶段」/「Stage」）" v={H.fullTilt.stagePrefix} set={(b) => edit((x) => { x.homeV2.fullTilt.stagePrefix = b })} />
        <BiF label="阶段轴无障碍标题" v={H.fullTilt.timelineAria} set={(b) => edit((x) => { x.homeV2.fullTilt.timelineAria = b })} />
      </div>
      <BiF label="章节说明（用 **文字** 标记加粗）" area rows={3} v={H.fullTilt.chapterDescription} set={(b) => edit((x) => { x.homeV2.fullTilt.chapterDescription = b })} />
      <BiF label="滚动提示" v={H.fullTilt.cue} set={(b) => edit((x) => { x.homeV2.fullTilt.cue = b })} />
      <Group label="三个阶段文案（固定 3 项，与 420 帧资源对应）" depth={2}>
        {H.fullTilt.phases.map((item, i) => (
          <ItemCard key={i} title={`阶段 ${i + 1}`}>
            <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
              <BiF label="标题" v={item.title} set={(b) => edit((x) => { x.homeV2.fullTilt.phases[i].title = b })} />
              <BiF label="简要说明" v={item.summary} set={(b) => edit((x) => { x.homeV2.fullTilt.phases[i].summary = b })} />
            </div>
            <BiF label="阶段描述" area rows={2} v={item.description} set={(b) => edit((x) => { x.homeV2.fullTilt.phases[i].description = b })} />
          </ItemCard>
        ))}
      </Group>
    </>
  )
}

/* ================= 产品中心 ================= */
function TabProduct({ d, edit }: { d: SiteContent; edit: Edit }) {
  const P = d.product
  return (
    <>
      <p className="text-[13px] text-[#4b4f57] leading-relaxed">
        层级：产品概述（载人型 / 载货型，各自含参数规格与应用场景） + 核心设计特点。点分组标题可展开或收起。
      </p>

      <Group label="产品概述" depth={1}>
        <Group label="载人型（Passenger）" depth={2}>
          <Group label="参数规格" depth={3}>
            <SectionTitle>页面头部</SectionTitle>
      <div className="space-y-4">
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
          <BiF label="小字标签" v={P.heroKicker} set={(b) => edit((x) => { x.product.heroKicker = b })} />
          <BiF label="大标题" v={P.heroTitle} set={(b) => edit((x) => { x.product.heroTitle = b })} />
        </div>
        <BiF label="页面描述" area rows={3} v={P.heroDesc} set={(b) => edit((x) => { x.product.heroDesc = b })} />
      </div>

      <SectionTitle>产品概览板块</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="小字标签" v={P.overview.kicker} set={(b) => edit((x) => { x.product.overview.kicker = b })} />
        <BiF label="标题" v={P.overview.title} set={(b) => edit((x) => { x.product.overview.title = b })} />
        <BiF label="描述" v={P.overview.desc} set={(b) => edit((x) => { x.product.overview.desc = b })} />
        <BiF label="参数区英文小字" v={P.specsKicker} set={(b) => edit((x) => { x.product.specsKicker = b })} />
      </div>
      <Field label="概览板块背景大图"><ImageField v={P.overview.img} set={(v) => edit((x) => { x.product.overview.img = v })} /></Field>

      <SectionTitle>性能参数（首页与产品页共用）</SectionTitle>
      <div className="space-y-4">
        {d.specs.map((s, i) => (
          <ItemCard key={i} title={`参数 ${i + 1}`} onDel={() => edit((x) => { x.specs.splice(i, 1) })}>
            <div className="grid md:grid-cols-4 gap-3">
              <Field label="数值（支持小数）">
                <input type="number" step="any" className={inputCls} value={s.value} onChange={(e) => edit((x) => { x.specs[i].value = Number(e.target.value) })} />
              </Field>
              <Field label="小数位数">
                <input type="number" min={0} max={4} className={inputCls} value={s.dec} onChange={(e) => edit((x) => { x.specs[i].dec = Math.max(0, Number(e.target.value)) })} />
              </Field>
              <Field label="单位（如 m / kg / km/h）">
                <input className={inputCls} value={s.unit} onChange={(e) => edit((x) => { x.specs[i].unit = e.target.value })} />
              </Field>
              <div />
            </div>
            <BiF label="参数名称" v={s.label} set={(b) => edit((x) => { x.specs[i].label = b })} />
            <BiF label="补充说明（可留空，如 1 飞行员 + 5 乘客）" v={s.suffix ?? { cn: '', en: '' }} set={(b) => edit((x) => { x.specs[i].suffix = b.cn || b.en ? b : undefined })} />
          </ItemCard>
        ))}
        <AddBtn label="+ 新增参数" onClick={() => edit((x) => { x.specs.push({ value: 0, dec: 0, unit: '', label: { cn: '新参数', en: 'New Spec' } }) })} />
      </div>

      <ModularSectionsEditor
        sections={P.sections}
        edit={(fn) => edit((x) => fn(x.product.sections))}
      />

          </Group>

          <Group label="应用场景" depth={3}>
            <PassengerSceneFields d={d} edit={edit} />
          </Group>
        </Group>

        <Group label="载货型（Cargo）" depth={2}>
          <Group label="参数规格" depth={3}>
            <CargoSpecFields d={d} edit={edit} />
          </Group>

          <Group label="货运构型（模块化）" depth={3}>
            <ModularSectionsEditor
              sections={d.cargoSections}
              edit={(fn) => edit((x) => fn(x.cargoSections))}
              title="货运构型与自定义板块（模块化 · 显示在机型参数之后）"
              hint="与载人型完全一致的编辑器：可增删、排序，并选择版式（图文左 / 图文右 / 全幅横幅 / 纯文字 / 卡片阵列）。默认「货运构型」由原固定表单迁移而来，可直接改成卡片阵列展示多种货舱构型。"
            />
          </Group>

          <Group label="应用场景" depth={3}>
            <CargoSceneFields d={d} edit={edit} />
          </Group>
        </Group>
      </Group>

      <Group label="核心设计特点" depth={1}>
        <FeatureFields d={d} edit={edit} />
      </Group>
    </>
  )
}

/* ================= 载货机型参数规格（并入产品中心配置） ================= */
function CargoSpecFields({ d, edit }: { d: SiteContent; edit: Edit }) {
  const miniBtn = 'text-[11px] px-1.5 text-[#4b4f57] hover:text-black disabled:opacity-30'
  return (
    <>
      <SectionTitle>机型参数</SectionTitle>
      <p className="text-[13px] text-[#4b4f57] leading-relaxed">
        机型在货运页上下排列，每台左右分栏、相邻机型左右交替；每台含厂商 / 状态、大图、关键指标、完整规格表。默认纯电版与混动版两台；要增加第三种动力形式，点底部「新增机型」。
      </p>
      {d.cargoModels.map((m, i) => (
        <ItemCard
          key={i}
          title={`机型 ${i + 1} · ${m.title.cn || '未命名'}`}
          onDel={() => edit((x) => { x.cargoModels.splice(i, 1) })}
          onUp={i > 0 ? () => edit((x) => { swap(x.cargoModels, i - 1, i) }) : undefined}
          onDown={i < d.cargoModels.length - 1 ? () => edit((x) => { swap(x.cargoModels, i, i + 1) }) : undefined}
        >
          <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
            <BiF label="小字标签（kicker）" v={m.kicker} set={(b) => edit((x) => { x.cargoModels[i].kicker = b })} />
            <BiF label="机型名称" v={m.title} set={(b) => edit((x) => { x.cargoModels[i].title = b })} />
            <BiF label="副标题" v={m.subtitle} set={(b) => edit((x) => { x.cargoModels[i].subtitle = b })} />
            <BiF label="厂商标识" v={m.maker} set={(b) => edit((x) => { x.cargoModels[i].maker = b })} />
            <BiF label="状态标签（如 研发中 / 概念设计）" v={m.status} set={(b) => edit((x) => { x.cargoModels[i].status = b })} />
          </div>
          <BiF label="机型描述" area rows={3} v={m.desc} set={(b) => edit((x) => { x.cargoModels[i].desc = b })} />
          <Field label="机型大图（建议 16:9 浅底 / 透明底飞机图）">
            <ImageField v={m.img} set={(v) => edit((x) => { x.cargoModels[i].img = v })} />
          </Field>
          <BiF label="参数区底部备注（填入真实参数后请把示例提示清空）" area v={m.note} set={(b) => edit((x) => { x.cargoModels[i].note = b })} />

          <div className="border-t border-black/10 pt-4 mt-2">
            <p className="text-[12px] tracking-wider text-[#4b4f57] mb-3">关键指标（建议 4 项）</p>
            <div className="space-y-3">
              {m.metrics.map((metric, j) => (
                <div key={j} className="border border-black/10 p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[12px] text-[#4b4f57]">指标 {j + 1}</span>
                    <div className="flex gap-2">
                      <button className={miniBtn} disabled={j === 0} onClick={() => edit((x) => { swap(x.cargoModels[i].metrics, j - 1, j) })}>↑上移</button>
                      <button className={miniBtn} disabled={j === m.metrics.length - 1} onClick={() => edit((x) => { swap(x.cargoModels[i].metrics, j, j + 1) })}>↓下移</button>
                      <button className={`${miniBtn} text-red-600 hover:text-red-800`} onClick={() => edit((x) => { x.cargoModels[i].metrics.splice(j, 1) })}>删除</button>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="flex items-end gap-2">
                      <div className="flex-1"><S label="数值（纯文本，如 2500）" v={metric.value} set={(v) => edit((x) => { x.cargoModels[i].metrics[j].value = v })} /></div>
                      <div>
                        <span className="block text-[12px] tracking-wider text-[#4b4f57] mb-1.5">大数字颜色</span>
                        <input
                          type="color"
                          value={metric.color || '#2749e1'}
                          onChange={(e) => edit((x) => { x.cargoModels[i].metrics[j].color = e.target.value })}
                          className="w-7 h-7 p-0 border border-black/20 rounded cursor-pointer bg-white"
                          title="大数字字体颜色"
                        />
                      </div>
                    </div>
                    <BiF label="单位（可留空）" v={metric.unit ?? { cn: '', en: '' }} set={(b) => edit((x) => { x.cargoModels[i].metrics[j].unit = b.cn || b.en ? b : undefined })} />
                  </div>
                  <BiF label="指标名称" v={metric.label} set={(b) => edit((x) => { x.cargoModels[i].metrics[j].label = b })} />
                  <BiF label="补充说明（可留空）" v={metric.note ?? { cn: '', en: '' }} set={(b) => edit((x) => { x.cargoModels[i].metrics[j].note = b.cn || b.en ? b : undefined })} />
                </div>
              ))}
              <AddBtn label="+ 新增指标" onClick={() => edit((x) => { x.cargoModels[i].metrics.push({ label: { cn: '新指标', en: 'New Metric' }, value: '0' }) })} />
            </div>
          </div>

          <div className="border-t border-black/10 pt-4 mt-4">
            <p className="text-[12px] tracking-wider text-[#4b4f57] mb-3">完整规格表</p>
            <div className="space-y-3">
              {m.specs.map((spec, j) => (
                <div key={j} className="border border-black/10 p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[12px] text-[#4b4f57]">规格 {j + 1}</span>
                    <div className="flex gap-2">
                      <button className={miniBtn} disabled={j === 0} onClick={() => edit((x) => { swap(x.cargoModels[i].specs, j - 1, j) })}>↑上移</button>
                      <button className={miniBtn} disabled={j === m.specs.length - 1} onClick={() => edit((x) => { swap(x.cargoModels[i].specs, j, j + 1) })}>↓下移</button>
                      <button className={`${miniBtn} text-red-600 hover:text-red-800`} onClick={() => edit((x) => { x.cargoModels[i].specs.splice(j, 1) })}>删除</button>
                    </div>
                  </div>
                  <BiF label="规格名称" v={spec.label} set={(b) => edit((x) => { x.cargoModels[i].specs[j].label = b })} />
                  <BiF label="规格数值" v={spec.value} set={(b) => edit((x) => { x.cargoModels[i].specs[j].value = b })} />
                </div>
              ))}
              <AddBtn label="+ 新增规格" onClick={() => edit((x) => { x.cargoModels[i].specs.push({ label: { cn: '新规格', en: 'New Spec' }, value: { cn: '', en: '' } }) })} />
            </div>
          </div>
        </ItemCard>
      ))}
      <AddBtn label="+ 新增机型" onClick={() => edit((x) => {
        x.cargoModels.push({
          kicker: { cn: 'NEW MODEL', en: 'NEW MODEL' },
          title: { cn: '新型号', en: 'New Model' },
          subtitle: { cn: '动力形式', en: 'Powertrain' },
          desc: { cn: '', en: '' },
          maker: { cn: '华羽先翔 · TransFuture Aviation', en: 'TransFuture Aviation' },
          status: { cn: '规划中', en: 'Planned' },
          img: 'img/aircraft.jpg',
          metrics: [],
          specs: [],
          note: { cn: '', en: '' },
        })
      })} />
    </>
  )
}

/* ================= 核心设计特点（并入产品中心） ================= */
function FeatureFields({ d, edit }: { d: SiteContent; edit: Edit }) {
  return (
    <>
      <SectionTitle>六大核心设计特点</SectionTitle>
      <div className="max-w-[320px]">
        <BiF label="板块英文小字" v={d.featuresKicker} set={(b) => edit((x) => { x.featuresKicker = b })} />
      </div>
      <Field label="深色板块背景图"><ImageField v={d.featuresBg} set={(v) => edit((x) => { x.featuresBg = v })} /></Field>
      {d.features.map((f, i) => (
        <ItemCard key={f.id + i} title={`特点 ${f.idx}`} onDel={() => edit((x) => { x.features.splice(i, 1) })}>
          <div className="grid md:grid-cols-3 gap-3">
            <S label="编号（如 01）" v={f.idx} set={(v) => edit((x) => { x.features[i].idx = v })} />
            <S label="链接标识（英文小写，如 tiltrotor）" v={f.id} set={(v) => edit((x) => { x.features[i].id = v.replace(/[^a-z0-9-]/gi, '').toLowerCase() })} />
            <Field label="配图"><ImageField v={f.img} set={(v) => edit((x) => { x.features[i].img = v })} /></Field>
          </div>
          <BiF label="标题" v={f.title} set={(b) => edit((x) => { x.features[i].title = b })} />
          <BiF label="一句话简介（卡片上显示）" v={f.short} set={(b) => edit((x) => { x.features[i].short = b })} />
          <BiParas label="专题页正文段落" v={f.paras} set={(arr) => edit((x) => { x.features[i].paras = arr })} />
        </ItemCard>
      ))}
      <AddBtn label="+ 新增设计特点" onClick={() => edit((x) => {
        x.features.push({
          id: `feature-${Date.now().toString(36)}`,
          idx: String(x.features.length + 1).padStart(2, '0'),
          img: 'img/aircraft.jpg',
          title: { cn: '新特点', en: 'New Feature' },
          short: { cn: '', en: '' },
          paras: [],
        })
      })} />
    </>
  )
}

/* ================= 载人型应用场景（并入产品中心） ================= */
function PassengerSceneFields({ d, edit }: { d: SiteContent; edit: Edit }) {
  return (
    <>
      <SectionTitle>应用场景板块</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="板块英文小字" v={d.scenes.kicker} set={(b) => edit((x) => { x.scenes.kicker = b })} />
        <BiF label="板块引言" v={d.scenes.intro} set={(b) => edit((x) => { x.scenes.intro = b })} />
      </div>
      {d.scenes.list.map((s, i) => (
        <ItemCard key={i} title={`场景 ${i + 1}`} onDel={() => edit((x) => { x.scenes.list.splice(i, 1) })}>
          <div className="grid md:grid-cols-2 gap-3">
            <Field label="配图"><ImageField v={s.img} set={(v) => edit((x) => { x.scenes.list[i].img = v })} /></Field>
            <BiF label="图片上方英文小字" v={s.en} set={(b) => edit((x) => { x.scenes.list[i].en = b })} />
          </div>
          <BiF label="场景名称" v={s.name} set={(b) => edit((x) => { x.scenes.list[i].name = b })} />
          <BiF label="场景描述（产品页显示）" v={s.desc} set={(b) => edit((x) => { x.scenes.list[i].desc = b })} />
        </ItemCard>
      ))}
      <AddBtn label="+ 新增应用场景" onClick={() => edit((x) => {
        x.scenes.list.push({ img: 'img/scene-1.jpg', name: { cn: '新场景', en: 'New Scenario' }, en: { cn: '', en: '' }, desc: { cn: '', en: '' } })
      })} />
    </>
  )
}

/* ================= 载货型应用场景（并入产品中心） ================= */
function CargoSceneFields({ d, edit }: { d: SiteContent; edit: Edit }) {
  return (
    <>
      <SectionTitle>货运应用场景板块</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="板块英文小字" v={d.cargoScenes.kicker} set={(b) => edit((x) => { x.cargoScenes.kicker = b })} />
        <BiF label="板块引言" v={d.cargoScenes.intro} set={(b) => edit((x) => { x.cargoScenes.intro = b })} />
      </div>
      {d.cargoScenes.list.map((s, i) => (
        <ItemCard key={i} title={`场景 ${i + 1}`} onDel={() => edit((x) => { x.cargoScenes.list.splice(i, 1) })}>
          <div className="grid md:grid-cols-2 gap-3">
            <Field label="配图"><ImageField v={s.img} set={(v) => edit((x) => { x.cargoScenes.list[i].img = v })} /></Field>
            <BiF label="图片上方英文小字" v={s.en} set={(b) => edit((x) => { x.cargoScenes.list[i].en = b })} />
          </div>
          <BiF label="场景名称" v={s.name} set={(b) => edit((x) => { x.cargoScenes.list[i].name = b })} />
          <BiF label="场景描述" v={s.desc} set={(b) => edit((x) => { x.cargoScenes.list[i].desc = b })} />
        </ItemCard>
      ))}
      <AddBtn label="+ 新增货运营景" onClick={() => edit((x) => {
        x.cargoScenes.list.push({ img: 'img/scene-1.jpg', name: { cn: '新场景', en: 'New Scenario' }, en: { cn: '', en: '' }, desc: { cn: '', en: '' } })
      })} />
    </>
  )
}

/* ================= 核心技术 ================= */
function TabTech({ d, edit }: { d: SiteContent; edit: Edit }) {
  const T = d.tech
  return (
    <>
      <SectionTitle>页面头部</SectionTitle>
      <div className="space-y-4">
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
          <BiF label="小字标签" v={T.heroKicker} set={(b) => edit((x) => { x.tech.heroKicker = b })} />
          <BiF label="大标题" v={T.heroTitle} set={(b) => edit((x) => { x.tech.heroTitle = b })} />
        </div>
        <BiF label="页面描述" area rows={3} v={T.heroDesc} set={(b) => edit((x) => { x.tech.heroDesc = b })} />
      </div>

      <SectionTitle>技术体系</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="板块标题" v={T.sysTitle} set={(b) => edit((x) => { x.tech.sysTitle = b })} />
        <BiF label="板块英文小字" v={T.sysKicker} set={(b) => edit((x) => { x.tech.sysKicker = b })} />
      </div>
      {T.sys.map((t, i) => (
        <ItemCard key={i} title={`体系 ${i + 1}`} onDel={() => edit((x) => { x.tech.sys.splice(i, 1) })}>
          <BiF label="标题" v={t.title} set={(b) => edit((x) => { x.tech.sys[i].title = b })} />
          <BiF label="描述" area v={t.desc} set={(b) => edit((x) => { x.tech.sys[i].desc = b })} />
        </ItemCard>
      ))}
      <AddBtn label="+ 新增技术方向" onClick={() => edit((x) => { x.tech.sys.push({ title: { cn: '新方向', en: 'New Area' }, desc: { cn: '', en: '' } }) })} />

      <SectionTitle>科研平台与成果</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="板块标题" v={T.platTitle} set={(b) => edit((x) => { x.tech.platTitle = b })} />
        <BiF label="板块英文小字" v={T.platKicker} set={(b) => edit((x) => { x.tech.platKicker = b })} />
      </div>
      {T.platforms.map((p, i) => (
        <ItemCard key={i} title={`平台 ${i + 1}`} onDel={() => edit((x) => { x.tech.platforms.splice(i, 1) })}>
          <BiF label="平台名称" v={p.title} set={(b) => edit((x) => { x.tech.platforms[i].title = b })} />
          <BiF label="平台说明" v={p.desc} set={(b) => edit((x) => { x.tech.platforms[i].desc = b })} />
        </ItemCard>
      ))}
      <AddBtn label="+ 新增科研平台" onClick={() => edit((x) => { x.tech.platforms.push({ title: { cn: '新平台', en: 'New Platform' }, desc: { cn: '', en: '' } }) })} />

      <SectionTitle>成果数字</SectionTitle>
      {T.stats.map((s, i) => (
        <ItemCard key={i} title={`数字 ${i + 1}`} onDel={() => edit((x) => { x.tech.stats.splice(i, 1) })}>
          <div className="grid md:grid-cols-2 gap-3">
            <S label="数字（如 30）" v={s.n} set={(v) => edit((x) => { x.tech.stats[i].n = v })} />
            <BiF label="单位（如 项 / +）" v={s.unit} set={(b) => edit((x) => { x.tech.stats[i].unit = b })} />
          </div>
          <BiF label="说明" v={s.label} set={(b) => edit((x) => { x.tech.stats[i].label = b })} />
        </ItemCard>
      ))}
      <AddBtn label="+ 新增成果数字" onClick={() => edit((x) => { x.tech.stats.push({ n: '0', unit: { cn: '', en: '' }, label: { cn: '新成果', en: 'New Stat' } }) })} />

      <SectionTitle>试验机图集</SectionTitle>
      {T.gallery.map((g, i) => (
        <ItemCard
          key={i}
          title={`图集 ${i + 1}`}
          onDel={() => edit((x) => { x.tech.gallery.splice(i, 1) })}
          onUp={i > 0 ? () => edit((x) => { const a = x.tech.gallery; [a[i - 1], a[i]] = [a[i], a[i - 1]] }) : undefined}
          onDown={i < T.gallery.length - 1 ? () => edit((x) => { const a = x.tech.gallery; [a[i + 1], a[i]] = [a[i], a[i + 1]] }) : undefined}
        >
          <Field label="图片"><ImageField v={g.img} set={(v) => edit((x) => { x.tech.gallery[i].img = v })} /></Field>
          <BiF label="图片下方说明文字" area v={g.caption} set={(b) => edit((x) => { x.tech.gallery[i].caption = b })} />
        </ItemCard>
      ))}
      <AddBtn
        label="+ 新增图集"
        onClick={() => edit((x) => { x.tech.gallery.push({ img: '', caption: { cn: '', en: '' } }) })}
      />
    </>
  )
}

/* ================= 资质、专利与飞行记录（核心技术页） ================= */
function TabCredentials({ d, edit }: { d: SiteContent; edit: Edit }) {
  const C = d.credentials
  return (
    <>
      <SectionTitle>板块头部</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="板块英文小字（kicker）" v={C.kicker} set={(b) => edit((x) => { x.credentials.kicker = b })} />
        <BiF label="板块标题" v={C.title} set={(b) => edit((x) => { x.credentials.title = b })} />
      </div>

      <SectionTitle>证书 / 专利 / 荣誉列表</SectionTitle>
      <p className="text-[13px] text-[#4b4f57] leading-relaxed">
        每项在页面以「竖版缩略图 + 文字」两列细线卡片展示。图片建议 3:4 竖版证书扫描件；静态模式先把文件放进网站 <code className="bg-black/5 px-1 rounded">img/</code> 目录再在此选择，服务器模式可直接上传。
      </p>
      <div className="space-y-4">
        {C.items.map((it, i) => (
          <ItemCard
            key={i}
            title={`条目 ${i + 1} · ${it.title.cn || '未命名'}`}
            onDel={() => edit((x) => { x.credentials.items.splice(i, 1) })}
            onUp={i > 0 ? () => edit((x) => { swap(x.credentials.items, i - 1, i) }) : undefined}
            onDown={i < C.items.length - 1 ? () => edit((x) => { swap(x.credentials.items, i, i + 1) }) : undefined}
          >
            <div className="grid md:grid-cols-2 gap-3">
              <Field label="证书 / 专利图片（建议竖版 3:4）">
                <ImageField v={it.img} set={(v) => edit((x) => { x.credentials.items[i].img = v })} />
              </Field>
              <S label="日期（可选，如 2026.09）" v={it.date ?? ''} set={(v) => edit((x) => { x.credentials.items[i].date = v.trim() || undefined })} />
            </div>
            <BiF label="类别标签（如 授权专利 / 企业荣誉）" v={it.kind} set={(b) => edit((x) => { x.credentials.items[i].kind = b })} />
            <BiF label="标题" v={it.title} set={(b) => edit((x) => { x.credentials.items[i].title = b })} />
            <BiF label="说明" area v={it.detail} set={(b) => edit((x) => { x.credentials.items[i].detail = b })} />
          </ItemCard>
        ))}
        <AddBtn label="+ 新增条目" onClick={() => edit((x) => {
          x.credentials.items.push({
            kind: { cn: '新类别', en: 'New Category' },
            title: { cn: '新证书', en: 'New Credential' },
            detail: { cn: '', en: '' },
            img: 'img/team-grid.jpg',
          })
        })} />
      </div>

      <SectionTitle>跨行证明卡（飞行记录等）</SectionTitle>
      <div className="space-y-4">
        <Field label="证明卡大图（建议横版 2:1）">
          <ImageField v={C.proof.img} set={(v) => edit((x) => { x.credentials.proof.img = v })} />
        </Field>
        <BiF label="类别标签" v={C.proof.kind} set={(b) => edit((x) => { x.credentials.proof.kind = b })} />
        <BiF label="标题" v={C.proof.title} set={(b) => edit((x) => { x.credentials.proof.title = b })} />
        <BiF label="说明" area rows={3} v={C.proof.detail} set={(b) => edit((x) => { x.credentials.proof.detail = b })} />
      </div>
    </>
  )
}

/* ================= 关于我们 ================= */
function TabAbout({ d, edit }: { d: SiteContent; edit: Edit }) {
  const A = d.about
  return (
    <>
      <SectionTitle>页面头部</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="小字标签" v={A.heroKicker} set={(b) => edit((x) => { x.about.heroKicker = b })} />
        <BiF label="大标题" v={A.heroTitle} set={(b) => edit((x) => { x.about.heroTitle = b })} />
      </div>

      <SectionTitle>企业介绍</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="板块标题" v={A.introTitle} set={(b) => edit((x) => { x.about.introTitle = b })} />
        <BiF label="板块英文小字" v={A.introKicker} set={(b) => edit((x) => { x.about.introKicker = b })} />
      </div>
      <BiParas label="介绍段落" v={A.intro} rows={8} set={(arr) => edit((x) => { x.about.intro = arr })} />
      <div className="space-y-3">
        <span className="block text-[12px] tracking-wider text-[#4b4f57]">城市布局标签</span>
        {A.cities.map((c, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="flex-1">
              <BiF label={`城市 ${i + 1}`} v={c} set={(b) => edit((x) => { x.about.cities[i] = b })} />
            </div>
            <button onClick={() => edit((x) => { x.about.cities.splice(i, 1) })} className="mt-6 text-[12px] px-3 py-1.5 rounded-full border border-red-300 text-red-600 hover:bg-red-50">删除</button>
          </div>
        ))}
        <AddBtn label="+ 新增城市" onClick={() => edit((x) => { x.about.cities.push({ cn: '新城市', en: 'New City' }) })} />
      </div>

      <SectionTitle>研发团队背景</SectionTitle>
      <div className="space-y-4">
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
          <BiF label="板块标题" v={A.teamTitle} set={(b) => edit((x) => { x.about.teamTitle = b })} />
          <BiF label="板块英文小字" v={A.teamKicker} set={(b) => edit((x) => { x.about.teamKicker = b })} />
          <BiF label="标签行（如 C919 · J-20）" v={A.teamTags} set={(b) => edit((x) => { x.about.teamTags = b })} />
          <BiF label="配图说明" v={A.teamCaption} set={(b) => edit((x) => { x.about.teamCaption = b })} />
        </div>
        <Field label="团队板块配图"><ImageField v={A.teamImg} set={(v) => edit((x) => { x.about.teamImg = v })} /></Field>
        <BiF label="团队介绍正文" area rows={4} v={A.team} set={(b) => edit((x) => { x.about.team = b })} />
      </div>

      <SectionTitle>发展里程碑（时间轴）</SectionTitle>
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
        <BiF label="板块标题" v={A.msTitle} set={(b) => edit((x) => { x.about.msTitle = b })} />
        <BiF label="板块英文小字" v={A.msKicker} set={(b) => edit((x) => { x.about.msKicker = b })} />
      </div>
      {A.milestones.map((m, i) => (
        <ItemCard key={i} title={`里程碑 ${i + 1}`} onDel={() => edit((x) => { x.about.milestones.splice(i, 1) })}>
          <div className="max-w-[220px]">
            <S label="时间（如 2026.08）" v={m.year} set={(v) => edit((x) => { x.about.milestones[i].year = v })} />
          </div>
          <BiF label="标题" v={m.title} set={(b) => edit((x) => { x.about.milestones[i].title = b })} />
          <BiF label="描述" area v={m.desc} set={(b) => edit((x) => { x.about.milestones[i].desc = b })} />
        </ItemCard>
      ))}
      <AddBtn label="+ 新增里程碑" onClick={() => edit((x) => { x.about.milestones.push({ year: '2026', title: { cn: '新里程碑', en: 'New Milestone' }, desc: { cn: '', en: '' } }) })} />
    </>
  )
}

/* ================= 新闻动态 ================= */
function TabNews({ d, edit }: { d: SiteContent; edit: Edit }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  return (
    <>
      <SectionTitle>新闻页头部</SectionTitle>
      <div className="space-y-4">
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
          <BiF label="小字标签" v={d.newsPage.heroKicker} set={(b) => edit((x) => { x.newsPage.heroKicker = b })} />
          <BiF label="大标题" v={d.newsPage.heroTitle} set={(b) => edit((x) => { x.newsPage.heroTitle = b })} />
        </div>
        <BiF label="页面描述" area rows={2} v={d.newsPage.heroDesc} set={(b) => edit((x) => { x.newsPage.heroDesc = b })} />
      </div>

      <SectionTitle>新闻列表（第一条将作为头条大图展示）</SectionTitle>
      <div className="space-y-3">
        {d.news.map((n, i) => (
          <div key={n.id + i} className="bg-white border border-black/10">
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="min-w-0">
                <span className="font-num text-[12.5px] text-[#4b4f57] mr-3">{n.date}</span>
                <span className="text-[14px] font-medium">{n.title.cn}</span>
                <span className="block text-[12px] text-[#4b4f57]/70 truncate">{n.title.en}</span>
              </div>
              <div className="flex gap-2 flex-none">
                <button onClick={() => setOpenIdx(openIdx === i ? null : i)} className="text-[12px] px-4 py-1.5 rounded-full border border-black/20 hover:border-black/50">
                  {openIdx === i ? '收起' : '编辑'}
                </button>
                <button onClick={() => { if (confirm('删除这条新闻？')) edit((x) => { x.news.splice(i, 1) }) }} className="text-[12px] px-4 py-1.5 rounded-full border border-red-300 text-red-600 hover:bg-red-50">
                  删除
                </button>
              </div>
            </div>
            {openIdx === i && (
              <div className="border-t border-black/10 p-5 space-y-4">
                <div className="grid md:grid-cols-3 gap-3">
                  <S label="日期（如 2026-09-04）" v={n.date} set={(v) => edit((x) => { x.news[i].date = v })} />
                  <S label="链接标识（英文小写）" v={n.id} set={(v) => edit((x) => { x.news[i].id = v.replace(/[^a-z0-9-]/gi, '').toLowerCase() })} />
                  <Field label="配图（可选）"><ImageField v={n.img || ''} set={(v) => edit((x) => { x.news[i].img = v || undefined })} /></Field>
                </div>
                <BiF label="分类标签" v={n.tag} set={(b) => edit((x) => { x.news[i].tag = b })} />
                <BiF label="标题" v={n.title} set={(b) => edit((x) => { x.news[i].title = b })} />
                <BiF label="摘要（列表页显示）" area v={n.excerpt} set={(b) => edit((x) => { x.news[i].excerpt = b })} />
                <BiParas label="正文段落" v={n.body} set={(arr) => edit((x) => { x.news[i].body = arr })} />
              </div>
            )}
          </div>
        ))}
        {d.news.length === 0 && <p className="text-[13px] text-[#4b4f57] py-6 text-center bg-white border border-black/10">暂无新闻</p>}
        <AddBtn label="+ 新增新闻" onClick={() => {
          edit((x) => {
            x.news.unshift({
              id: `news-${Date.now().toString(36)}`,
              date: new Date().toISOString().slice(0, 10),
              tag: { cn: '企业动态', en: 'Company' },
              title: { cn: '新新闻标题', en: 'New News Title' },
              excerpt: { cn: '', en: '' },
              body: [],
            } satisfies NewsItem)
          })
          setOpenIdx(0)
        }} />
      </div>
    </>
  )
}

/* ================= 投资机构 ================= */
function TabInvestors({ d, edit }: { d: SiteContent; edit: Edit }) {
  return (
    <>
      <SectionTitle>投资机构展示</SectionTitle>
      <div className="max-w-[360px]">
        <BiF label="板块标题" v={d.investors.title} set={(b) => edit((x) => { x.investors.title = b })} />
      </div>
      {d.investors.list.map((inv, i) => (
        <ItemCard key={i} title={`机构 ${i + 1}`} onDel={() => edit((x) => { x.investors.list.splice(i, 1) })}>
          <div className="grid md:grid-cols-2 gap-3 items-end">
            <Field label="Logo 图片"><ImageField v={inv.img} set={(v) => edit((x) => { x.investors.list[i].img = v })} /></Field>
            <div className="flex items-center gap-3 pb-1">
              {inv.img && <img src={inv.img} alt="" className="h-[30px] w-auto object-contain bg-white" />}
            </div>
          </div>
          <BiF label="机构名称" v={inv.name} set={(b) => edit((x) => { x.investors.list[i].name = b })} />
        </ItemCard>
      ))}
      <AddBtn label="+ 新增投资机构" onClick={() => edit((x) => { x.investors.list.push({ img: 'img/inv-2.png', name: { cn: '新机构', en: 'New Investor' } }) })} />
      <p className="text-[12.5px] text-[#4b4f57]">Logo 建议 PNG 透明底；服务器模式可直接上传，静态模式需先放入 img/ 目录。</p>
    </>
  )
}

/* ================= 资料下载 ================= */
function TabDownloads({ d, edit }: { d: SiteContent; edit: Edit }) {
  const D = d.downloads
  return (
    <>
      <SectionTitle>页面头部</SectionTitle>
      <div className="space-y-4">
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
          <BiF label="小字标签" v={D.heroKicker} set={(b) => edit((x) => { x.downloads.heroKicker = b })} />
          <BiF label="大标题" v={D.heroTitle} set={(b) => edit((x) => { x.downloads.heroTitle = b })} />
        </div>
        <BiF label="页面描述" area rows={2} v={D.heroDesc} set={(b) => edit((x) => { x.downloads.heroDesc = b })} />
        <div className="max-w-[360px]">
          <S label="索取资料的接收邮箱" v={D.mail} set={(v) => edit((x) => { x.downloads.mail = v })} />
        </div>
      </div>

      <SectionTitle>资料卡片</SectionTitle>
      {D.list.map((item, i) => (
        <ItemCard key={i} title={`资料 ${i + 1}`} onDel={() => edit((x) => { x.downloads.list.splice(i, 1) })}>
          <BiF label="资料名称" v={item.title} set={(b) => edit((x) => { x.downloads.list[i].title = b })} />
          <BiF label="资料说明" v={item.desc} set={(b) => edit((x) => { x.downloads.list[i].desc = b })} />
        </ItemCard>
      ))}
      <AddBtn label="+ 新增资料卡片" onClick={() => edit((x) => { x.downloads.list.push({ title: { cn: '新资料', en: 'New File' }, desc: { cn: '', en: '' } }) })} />

      <SectionTitle>页底备注</SectionTitle>
      <BiF label="备注文字" area rows={2} v={D.note} set={(b) => edit((x) => { x.downloads.note = b })} />
    </>
  )
}

/* ================= 联系我们 ================= */
function TabContact({ d, edit }: { d: SiteContent; edit: Edit }) {
  const C = d.contact
  return (
    <>
      <SectionTitle>页面头部</SectionTitle>
      <div className="space-y-4">
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
          <BiF label="小字标签" v={C.heroKicker} set={(b) => edit((x) => { x.contact.heroKicker = b })} />
          <BiF label="大标题" v={C.heroTitle} set={(b) => edit((x) => { x.contact.heroTitle = b })} />
        </div>
        <BiF label="页面描述" area rows={2} v={C.heroDesc} set={(b) => edit((x) => { x.contact.heroDesc = b })} />
      </div>

      <SectionTitle>公司地址（页脚同步显示）</SectionTitle>
      {C.addresses.map((a, i) => (
        <ItemCard key={i} title={`地址 ${i + 1}`} onDel={() => edit((x) => { x.contact.addresses.splice(i, 1) })}>
          <BiF label="地址" v={a} set={(b) => edit((x) => { x.contact.addresses[i] = b })} />
        </ItemCard>
      ))}
      <AddBtn label="+ 新增地址" onClick={() => edit((x) => { x.contact.addresses.push({ cn: '', en: '' }) })} />

      <SectionTitle>联系邮箱（页脚同步显示）</SectionTitle>
      {C.emails.map((e, i) => (
        <ItemCard key={i} title={`邮箱 ${i + 1}`} onDel={() => edit((x) => { x.contact.emails.splice(i, 1) })}>
          <BiF label="用途标签" v={e.label} set={(b) => edit((x) => { x.contact.emails[i].label = b })} />
          <S label="邮箱地址" v={e.mail} set={(v) => edit((x) => { x.contact.emails[i].mail = v })} />
        </ItemCard>
      ))}
      <AddBtn label="+ 新增邮箱" onClick={() => edit((x) => { x.contact.emails.push({ label: { cn: '商务对接', en: 'Business' }, mail: '' }) })} />

      <SectionTitle>商务合作咨询表单</SectionTitle>
      <div className="space-y-4">
        <div className="max-w-[360px]">
          <S label="表单提交的接收邮箱" v={C.mail} set={(v) => edit((x) => { x.contact.mail = v })} />
        </div>
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
          <BiF label="表单标题" v={C.form.title} set={(b) => edit((x) => { x.contact.form.title = b })} />
          <BiF label="姓名占位" v={C.form.name} set={(b) => edit((x) => { x.contact.form.name = b })} />
          <BiF label="公司占位" v={C.form.org} set={(b) => edit((x) => { x.contact.form.org = b })} />
          <BiF label="电话占位" v={C.form.phone} set={(b) => edit((x) => { x.contact.form.phone = b })} />
          <BiF label="邮箱占位" v={C.form.email} set={(b) => edit((x) => { x.contact.form.email = b })} />
          <BiF label="合作类型标签" v={C.form.type} set={(b) => edit((x) => { x.contact.form.type = b })} />
          <BiF label="留言占位" v={C.form.msg} set={(b) => edit((x) => { x.contact.form.msg = b })} />
          <BiF label="提交按钮" v={C.form.submit} set={(b) => edit((x) => { x.contact.form.submit = b })} />
          <BiF label="邮件主题前缀" v={C.form.subject} set={(b) => edit((x) => { x.contact.form.subject = b })} />
          <BiF label="提交成功提示" v={C.form.sent} set={(b) => edit((x) => { x.contact.form.sent = b })} />
        </div>
        <BiF label="表单下方说明" area rows={2} v={C.form.note} set={(b) => edit((x) => { x.contact.form.note = b })} />
        <div className="space-y-3">
          <span className="block text-[12px] tracking-wider text-[#4b4f57]">合作类型选项</span>
          {C.form.types.map((t, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="flex-1">
                <BiF label={`选项 ${i + 1}`} v={t} set={(b) => edit((x) => { x.contact.form.types[i] = b })} />
              </div>
              <button onClick={() => edit((x) => { x.contact.form.types.splice(i, 1) })} className="mt-6 text-[12px] px-3 py-1.5 rounded-full border border-red-300 text-red-600 hover:bg-red-50">删除</button>
            </div>
          ))}
          <AddBtn label="+ 新增选项" onClick={() => edit((x) => { x.contact.form.types.push({ cn: '新选项', en: 'New Option' }) })} />
        </div>
      </div>
    </>
  )
}
