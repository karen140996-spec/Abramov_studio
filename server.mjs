import { isIP } from 'node:net'
import { createServer } from 'node:http'
import { extname } from 'node:path'
import { gzipSync } from 'node:zlib'
import { compile } from './build.mjs'
import { settings } from './src/config.mjs'
import { storage, accept } from './src/leads.mjs'
import { measure } from './src/analytics.mjs'

const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
}
export function start(config, sendMetric = measure) {
  const db = storage(config)
  const files = compile(config)
  const compressed = new Map()
  const rates = new Map()
  function overLimit(address, lead) {
    const now = Date.now()
    const id = address + (lead ? '/lead' : '/event')
    if (rates.size > 1000) for (const [k, v] of rates) if (v.until < now) rates.delete(k)
    if (!rates.has(id) || rates.get(id).until < now) rates.set(id, { until: now + 60000, count: 0 })
    return ++rates.get(id).count > (lead ? 10 : 120)
  }
  const server = createServer({ requestTimeout: 15000 }, async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
    )
    const send = (status, body = '', type = 'text/plain') => {
      res.writeHead(status, { 'Content-Type': type + (type.startsWith('text') ? '; charset=utf-8' : '') })
      res.end(req.method === 'HEAD' ? undefined : body)
    }
    try {
      if (config.test && req.headers.host !== new URL(config.origin).host) return send(403)
      const { pathname: path, search } = new URL(req.url, 'http://localhost')
      if (path === '/api/leads' || path === '/api/events') {
        res.setHeader('Cache-Control', 'no-store')
        if (req.method !== 'POST') return send(405)
        if (
          req.headers.origin !== config.origin ||
          !/^application\/json(\s*;|$)/i.test(req.headers['content-type'] || '')
        )
          return send(403)
        const forwarded = req.headers['x-real-ip']
        const address = config.proxy && isIP(forwarded) ? forwarded : req.socket.remoteAddress
        if (overLimit(address, path === '/api/leads')) return send(429)
        const chunks = []
        let length = 0
        for await (const chunk of req) {
          length += chunk.length
          if (length > 49152) return send(413)
          chunks.push(chunk)
        }
        let raw
        try {
          raw = JSON.parse(Buffer.concat(chunks).toString())
        } catch {
          return send(400)
        }
        if (path === '/api/events') {
          void sendMetric(config, raw)
          return send(204)
        }
        const result = accept(db, config, raw)
        if (result.created)
          void sendMetric(
            config,
            {
              path: raw.path,
              name: 'generate_lead',
              allowed: raw.allowed,
              cid: raw.cid,
              service: raw.service,
            },
            true,
          )
        return send(result.status, JSON.stringify(result), 'application/json')
      }
      if (!['GET', 'HEAD'].includes(req.method)) return send(405)
      if (path === '/' || (!path.endsWith('/') && files.has(path + '/'))) {
        res.setHeader('Location', (path === '/' ? '/ru/' : path + '/') + search)
        return send(308)
      }
      const file = files.get(path)
      if (!file)
        return send(
          404,
          files.get(path === '/en' || path.startsWith('/en/') ? '/en/404.html' : '/ru/404.html'),
          'text/html',
        )
      const type = types[extname(path)] || 'text/html'
      res.setHeader('Cache-Control', config.test ? 'no-store' : 'no-cache')
      res.setHeader('Vary', 'Accept-Encoding')
      const status = path.endsWith('/404.html') ? 404 : 200
      if (
        (type.startsWith('text/') || type.endsWith('xml')) &&
        /\bgzip\b/.test(req.headers['accept-encoding'])
      ) {
        if (!compressed.has(path)) compressed.set(path, gzipSync(file))
        res.setHeader('Content-Encoding', 'gzip')
        return send(status, compressed.get(path), type)
      }
      return send(status, file, type)
    } catch {
      return send(503)
    }
  })
  server.on('close', () => db?.close())
  server.listen(config.port, '127.0.0.1', () =>
    console.log((config.test ? 'LOCAL TEST • ' : '') + 'Local: http://127.0.0.1:' + config.port + '/ru/'),
  )
  return server
}
if (import.meta.main) {
  process.umask(0o077)
  const config = settings(process.env, process.argv.includes('--local-test'))
  if (!config.db) console.warn('LEADS_DB missing. Enquiries are disabled (503).')
  start(config)
}
