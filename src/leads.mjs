import { DatabaseSync } from 'node:sqlite'
import { createHash, randomUUID } from 'node:crypto'
import { resolve, isAbsolute } from 'node:path'
import { attribution } from './analytics.mjs'
import { services, languages, pages } from './routes.mjs'

export function storage(config) {
  if (!config.db) return null
  if (
    !config.test &&
    (!isAbsolute(config.db) || ['public', 'dist'].some((d) => config.db.startsWith(resolve(d) + '/')))
  )
    throw Error('Use an absolute path outside public and dist for LEADS_DB')
  const db = new DatabaseSync(config.db)
  db.exec(`PRAGMA busy_timeout=3000;
    PRAGMA synchronous=FULL;
    CREATE TABLE IF NOT EXISTS leads(
      id TEXT PRIMARY KEY, request_id TEXT UNIQUE NOT NULL, signature TEXT NOT NULL,
      created_at INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'received'
        CHECK(status IN ('received','qualified','won','rejected')),
      crm_id TEXT UNIQUE, qualified_at INTEGER, won_at INTEGER, payload TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS duplicate ON leads(signature,created_at)`)
  return db
}
const limits = {
  task: 5000,
  contact: 254,
  name: 100,
  company: 180,
  deadline: 100,
  budget: 100,
  audience: 400,
  stage: 400,
  features: 800,
  limits: 600,
}
export function accept(db, cfg, raw) {
  const bad = { status: 422, ok: false }
  if (
    !raw ||
    raw.website ||
    !languages.includes(raw.lang) ||
    !cfg.methods.includes(raw.method) ||
    ![...services, 'other'].includes(raw.service) ||
    !pages.some((p) => p.path === raw.path && p.lang === raw.lang) ||
    (cfg.consent[raw.lang] && raw.consent !== true) ||
    !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(raw.requestId)
  )
    return bad
  const payload = { lang: raw.lang, path: raw.path, method: raw.method, service: raw.service }
  for (const [k, max] of Object.entries(limits)) {
    if (raw[k] === undefined) continue
    if (typeof raw[k] !== 'string' || raw[k].length > max) return bad
    payload[k] = raw[k].trim()
  }
  const valid = {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^\+?\d[\d ()-]{5,20}\d$/,
    telegram: /^@?[A-Za-z][A-Za-z0-9_]{4,31}$/,
  }
  if (!payload.task || !payload.contact || !valid[payload.method].test(payload.contact)) return bad
  if (!db) return { status: 503, ok: false }
  if (cfg.consent[raw.lang])
    payload.consent = { text: cfg.consent[raw.lang], document: cfg.policy[raw.lang], time: Date.now() }
  payload.attribution =
    cfg.test || (raw.allowed === true && cfg.analytics.languages.includes(raw.lang))
      ? attribution(raw.attribution)
      : null
  if (raw.service === 'mvp' || pages.some((p) => p.path === raw.path && p.id === 'mvp'))
    payload.variant = cfg.variant
  const signature = createHash('sha256')
    .update(JSON.stringify([payload.contact.toLowerCase(), payload.task]))
    .digest('hex')
  const now = Date.now()
  const id = randomUUID()
  db.exec('BEGIN IMMEDIATE')
  try {
    const previous = db
      .prepare(
        'SELECT id,signature FROM leads WHERE request_id=? OR (signature=? AND created_at>?) LIMIT 1',
      )
      .get(raw.requestId, signature, now - 86400000)
    if (!previous)
      db.prepare('INSERT INTO leads (id,request_id,signature,created_at,payload) VALUES (?,?,?,?,?)').run(
        id,
        raw.requestId,
        signature,
        now,
        JSON.stringify(payload),
      )
    db.exec('COMMIT')
    if (previous && previous.signature !== signature) return { status: 409, ok: false }
    return { ok: true, status: previous ? 200 : 201, id: previous?.id || id, created: !previous }
  } catch (error) {
    db.exec('ROLLBACK')
    throw error
  }
}
