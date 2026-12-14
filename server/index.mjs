/**
 * 华羽先翔官网 · 一体化服务器（零依赖，Node.js ≥ 18 即可运行）
 *
 * 功能：
 *   1. 托管 dist/ 静态文件（前端页面）
 *   2. 内容管理 API（见 server/api.mjs，npm run dev 时也挂载同一套接口）
 *
 * 环境变量：
 *   PORT           监听端口，默认 3000
 *   ADMIN_PASSWORD 管理后台密码，默认 huayu2026（部署后请立即修改）
 *   DATA_DIR       内容数据目录，默认 ./data（Docker 中建议挂载卷持久化）
 *
 * 启动：node server/index.mjs
 */
import http from 'node:http'
import zlib from 'node:zlib'
import { readFile, stat } from 'node:fs/promises'
import { existsSync, createReadStream } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { handleApi, send, MIME, CONTENT_FILE } from './api.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DIST = path.join(ROOT, 'dist')
const PORT = Number(process.env.PORT || 3000)
/** 可 gzip 压缩的文本类资源（JS/CSS/HTML 等，压缩后传输量约降为 1/4） */
const COMPRESSIBLE = new Set(['.html', '.js', '.css', '.json', '.svg', '.txt', '.xml', '.mjs'])

async function serveStatic(req, res, urlPath) {
  // 防目录穿越
  const safe = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '')
  let file = path.join(DIST, safe)
  if (!file.startsWith(DIST)) return send(res, 403, { error: 'forbidden' })
  if (!existsSync(file) || urlPath === '/' || urlPath.endsWith('/')) {
    file = path.join(DIST, 'index.html')
  }
  try {
    const ext = path.extname(file).toLowerCase()
    const cache = ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable'
    const headers = { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': cache }
    // 视频/图片等二进制资源：流式传输 + Range 支持（边下边播、可拖进度条）
    if (!COMPRESSIBLE.has(ext)) {
      const { size } = await stat(file)
      headers['Accept-Ranges'] = 'bytes'
      const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '')
      if (range && (range[1] || range[2])) {
        const start = range[1] ? parseInt(range[1], 10) : Math.max(0, size - parseInt(range[2], 10))
        const end = range[1] ? (range[2] ? Math.min(parseInt(range[2], 10), size - 1) : size - 1) : size - 1
        if (start >= size || start > end) {
          res.writeHead(416, { 'Content-Range': `bytes */${size}` })
          return res.end()
        }
        res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 })
        if (req.method === 'HEAD') return res.end()
        return createReadStream(file, { start, end }).pipe(res)
      }
      res.writeHead(200, { ...headers, 'Content-Length': size })
      if (req.method === 'HEAD') return res.end()
      return createReadStream(file).pipe(res)
    }
    let data = await readFile(file)
    const accept = String(req.headers['accept-encoding'] || '')
    if (data.length > 1024) {
      if (accept.includes('gzip')) {
        data = zlib.gzipSync(data)
        headers['Content-Encoding'] = 'gzip'
      } else if (accept.includes('deflate')) {
        data = zlib.deflateSync(data)
        headers['Content-Encoding'] = 'deflate'
      }
    }
    res.writeHead(200, headers)
    if (req.method === 'HEAD') return res.end()
    res.end(data)
  } catch {
    send(res, 404, { error: 'not found' })
  }
}

const server = http.createServer(async (req, res) => {
  try {
    if (await handleApi(req, res)) return
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)
    const p = decodeURIComponent(url.pathname)
    if (req.method === 'GET' || req.method === 'HEAD') return serveStatic(req, res, p)
    send(res, 405, { error: 'method not allowed' })
  } catch (e) {
    send(res, 500, { error: String(e?.message || e) })
  }
})

server.listen(PORT, () => {
  console.log(`[transfuture] 网站服务已启动: http://localhost:${PORT}`)
  console.log(`[transfuture] 内容数据文件: ${CONTENT_FILE}`)
})
