import path from "path"
import fs from "fs"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// 本地开发也挂载完整内容 API（与生产服务器共用 server/api.mjs），
// 因此 npm run dev 下管理后台同样可以登录、上传图片/视频、保存内容。
function cmsApi(): Plugin {
  return {
    name: 'tf-cms-api',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url || ''
        if (!url.startsWith('/api/') && !url.startsWith('/uploads/')) return next()
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        // @ts-expect-error 纯运行时加载 .mjs（Node 端模块，无类型声明）
        import('./server/api.mjs')
          .then((m) => m.handleApi(req, res))
          .then((handled) => { if (!handled) next() })
          .catch(() => next())
      })
    },
  }
}

// 枚举 public/ 下的内置媒体文件（图片/视频），导出 PUBLIC_ASSETS 常量。
// 构建时按磁盘实际内容生成 → dist 下拉菜单始终与 img/ 目录一致；
// dev 模式下监听 public/ 目录，新增/删除文件即时刷新。
function publicAssets(): Plugin {
  const VIRTUAL = 'virtual:public-assets'
  const EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.mp4', '.webm', '.mov'])
  function scan(root: string): string[] {
    const out: string[] = []
    const walk = (dir: string, prefix: string) => {
      let entries: any[] = []
      try { entries = fs.readdirSync(dir, { withFileTypes: true }) } catch { return }
      for (const e of entries) {
        if (e.name.startsWith('.')) continue
        if (e.isDirectory()) walk(path.join(dir, e.name), `${prefix}${e.name}/`)
        else if (EXTS.has(path.extname(e.name).toLowerCase())) out.push(`${prefix}${e.name}`)
      }
    }
    walk(path.join(root, 'public'), '')
    out.sort()
    return out
  }
  return {
    name: 'tf-public-assets',
    resolveId(id) { return id === VIRTUAL ? '\0' + VIRTUAL : null },
    load(id) {
      if (id !== '\0' + VIRTUAL) return null
      const files = scan(process.cwd())
      return `export const PUBLIC_ASSETS = ${JSON.stringify(files)}`
    },
    configureServer(server) {
      const pub = path.join(process.cwd(), 'public')
      server.watcher.add(pub)
      server.watcher.on('add', (f) => { if (f.startsWith(pub)) invalidate() })
      server.watcher.on('unlink', (f) => { if (f.startsWith(pub)) invalidate() })
      function invalidate() {
        const mod = server.moduleGraph.getModuleById('\0' + VIRTUAL)
        if (mod) server.moduleGraph.invalidateModule(mod)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [inspectAttr(), react(), cmsApi(), publicAssets()],
  server: {
    port: 3000,
    // 放行内网穿透工具的临时域名（natapp / cpolar / 花生壳等），
    // 方便本地调试时分享给外部朋友临时预览。
    allowedHosts: ['.natappfree.cc', '.natapp.cc', '.cpolar.cn', '.cpolar.top', '.oray.net'],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
