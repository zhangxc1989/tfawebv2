/**
 * 华羽先翔官网 · 内容管理 API（共享模块）
 *
 * 同一份代码同时挂在两处：
 *   1. 生产服务器 server/index.mjs（npm start / Docker）
 *   2. Vite 开发服务器（npm run dev）——本地调试也能上传媒体、保存内容
 *
 * 环境变量：
 *   ADMIN_PASSWORD 管理后台密码，默认 huayu2026（部署后请立即修改）
 *   DATA_DIR       内容数据目录，默认 <项目根>/data
 */
import { readFile, writeFile, mkdir, rename, readdir, stat } from 'node:fs/promises'
import { existsSync, createReadStream } from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'huayu2026'
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, 'data')
const CONTENT_FILE = path.join(DATA_DIR, 'content.json')
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads')

export const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
}

/* ---------- 令牌：HMAC 签名，7 天有效 ---------- */
const SECRET = crypto.createHash('sha256').update(`tf-admin:${ADMIN_PASSWORD}`).digest()
const TOKEN_TTL = 7 * 24 * 3600 * 1000

function signToken() {
  const exp = String(Date.now() + TOKEN_TTL)
  const sig = crypto.createHmac('sha256', SECRET).update(exp).digest('base64url')
  return `${exp}.${sig}`
}

function verifyToken(token) {
  if (typeof token !== 'string') return false
  const [exp, sig] = token.split('.')
  if (!exp || !sig) return false
  if (Number(exp) < Date.now()) return false
  const expect = crypto.createHmac('sha256', SECRET).update(exp).digest('base64url')
  const a = Buffer.from(sig)
  const b = Buffer.from(expect)
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

/* ---------- 工具 ---------- */
export function send(res, status, body, type = 'application/json; charset=utf-8') {
  const data = typeof body === 'string' ? body : JSON.stringify(body)
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' })
  res.end(data)
}

function readBody(req, limit = 4 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []
    req.on('data', (c) => {
      size += c.length
      if (size > limit) {
        reject(new Error('payload too large'))
        req.destroy()
        return
      }
      chunks.push(c)
    })
    req.on('end', () => resolve(Buffer.concat(chunks)))
    req.on('error', reject)
  })
}

/**
 * 处理 API 与上传文件的请求。
 * @returns {Promise<boolean>} 已处理返回 true，否则 false（交给静态服务 / Vite）
 */
export async function handleApi(req, res) {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)
  const p = decodeURIComponent(url.pathname)

  if (!p.startsWith('/api/') && !p.startsWith('/uploads/')) return false

  try {
    if (p === '/api/content' && req.method === 'GET') {
      if (!existsSync(CONTENT_FILE)) return send(res, 404, { error: 'no content yet' }), true
      const raw = await readFile(CONTENT_FILE, 'utf-8')
      return send(res, 200, { ok: true, content: JSON.parse(raw) }), true
    }

    if (p === '/api/login' && req.method === 'POST') {
      const body = JSON.parse(((await readBody(req)) || Buffer.alloc(0)).toString('utf-8') || '{}')
      if (body.password === ADMIN_PASSWORD) return send(res, 200, { token: signToken() }), true
      return send(res, 401, { error: '密码错误' }), true
    }

    if (p === '/api/upload' && req.method === 'POST') {
      const auth = req.headers.authorization || ''
      if (!verifyToken(auth.replace(/^Bearer\s+/i, ''))) return send(res, 401, { error: '未登录或登录已过期' }), true
      const rawName = url.searchParams.get('name') || 'image.jpg'
      const ext = (path.extname(rawName) || '.jpg').toLowerCase()
      if (!['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.mp4', '.webm', '.mov'].includes(ext)) {
        return send(res, 400, { error: '仅支持 png/jpg/webp/gif/svg 图片或 mp4/webm/mov 视频' }), true
      }
      const buf = await readBody(req, 600 * 1024 * 1024) // 媒体文件最大 600MB
      if (!buf.length) return send(res, 400, { error: '空文件' }), true
      const base = path.basename(rawName, path.extname(rawName)).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'img'
      const name = `${Date.now().toString(36)}-${base}${ext}`
      await mkdir(UPLOAD_DIR, { recursive: true })
      await writeFile(path.join(UPLOAD_DIR, name), buf)
      return send(res, 200, { ok: true, path: `uploads/${name}` }), true
    }

    if (p === '/api/uploads' && req.method === 'GET') {
      const auth = req.headers.authorization || ''
      if (!verifyToken(auth.replace(/^Bearer\s+/i, ''))) return send(res, 401, { error: '未登录或登录已过期' }), true
      await mkdir(UPLOAD_DIR, { recursive: true })
      const files = (await readdir(UPLOAD_DIR)).filter((f) => !f.startsWith('.')).sort().reverse()
      return send(res, 200, { ok: true, files: files.map((f) => `uploads/${f}`) }), true
    }

    // 实时扫描 public/ 下的内置媒体文件（图片/视频），后台下拉列表与磁盘保持同步
    if (p === '/api/assets' && req.method === 'GET') {
      const PUB = path.join(ROOT, 'public')
      const exts = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.mp4', '.webm', '.mov'])
      const out = []
      async function walk(dir, prefix) {
        if (!existsSync(dir)) return
        for (const e of await readdir(dir, { withFileTypes: true })) {
          if (e.name.startsWith('.')) continue
          if (e.isDirectory()) await walk(path.join(dir, e.name), `${prefix}${e.name}/`)
          else if (exts.has(path.extname(e.name).toLowerCase())) out.push(`${prefix}${e.name}`)
        }
      }
      await walk(PUB, '')
      out.sort()
      return send(res, 200, { ok: true, files: out }), true
    }

    if (p.startsWith('/uploads/') && (req.method === 'GET' || req.method === 'HEAD')) {
      const name = path.basename(p) // 防目录穿越
      const file = path.join(UPLOAD_DIR, name)
      if (!existsSync(file)) return send(res, 404, { error: 'not found' }), true
      const { size } = await stat(file)
      const ext = path.extname(file).toLowerCase()
      const head = {
        'Content-Type': MIME[ext] || 'application/octet-stream',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'Accept-Ranges': 'bytes',
      }
      // 支持 HTTP Range：大视频边下边播、可拖动进度条
      const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '')
      if (range && (range[1] || range[2])) {
        const start = range[1] ? parseInt(range[1], 10) : Math.max(0, size - parseInt(range[2], 10))
        const end = range[1] ? (range[2] ? Math.min(parseInt(range[2], 10), size - 1) : size - 1) : size - 1
        if (start >= size || start > end) {
          res.writeHead(416, { 'Content-Range': `bytes */${size}` })
          res.end()
          return true
        }
        res.writeHead(206, { ...head, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 })
        if (req.method === 'HEAD') { res.end(); return true }
        createReadStream(file, { start, end }).pipe(res)
        return true
      }
      res.writeHead(200, { ...head, 'Content-Length': size })
      if (req.method === 'HEAD') { res.end(); return true }
      createReadStream(file).pipe(res)
      return true
    }

    if (p === '/api/content' && req.method === 'PUT') {
      const auth = req.headers.authorization || ''
      if (!verifyToken(auth.replace(/^Bearer\s+/i, ''))) return send(res, 401, { error: '未登录或登录已过期' }), true
      const text = (await readBody(req)).toString('utf-8')
      const parsed = JSON.parse(text) // 校验是合法 JSON
      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
        return send(res, 400, { error: '内容必须是 JSON 对象' }), true
      }
      await mkdir(DATA_DIR, { recursive: true })
      const tmp = `${CONTENT_FILE}.tmp`
      await writeFile(tmp, JSON.stringify(parsed, null, 2), 'utf-8')
      await rename(tmp, CONTENT_FILE) // 原子写入，避免写一半损坏
      return send(res, 200, { ok: true }), true
    }

    send(res, 404, { error: 'unknown api' })
    return true
  } catch (e) {
    send(res, 500, { error: String(e?.message || e) })
    return true
  }
}

export { CONTENT_FILE, UPLOAD_DIR }
