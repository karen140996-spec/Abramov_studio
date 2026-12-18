import { test } from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { compile } from '../build.mjs'
import { settings } from '../src/config.mjs'
import { pages, pathFor, guides } from '../src/routes.mjs'
import { storage, accept } from '../src/leads.mjs'
import { measure } from '../src/analytics.mjs'

const production = settings({
  SITE_URL: 'https://studio.example',
  GA4_ID: 'G-TEST',
  GA4_SECRET: 'never-in-html',
  ANALYTICS_LANGS: 'ru,en',
})
const files = compile(production)
const cfg = settings({}, true)
const sample = {
  path: '/ru/',
  task: 'Проверить форму',
  contact: 'synthetic@example.org',
  method: 'email',
  service: 'other',
  lang: 'ru',
  requestId: randomUUID(),
}

test('Pre-rendered site has distinct metadata, canonical language pairs, valid links and no public drafts', () => {
  assert.equal(pages.length, 34)
  const titles = new Set(),
    descriptions = new Set()
  const seen = new Set(['/ru/'])
  for (const { lang, id, path } of pages) {
    const html = files.get(path)
    assert.ok(html.includes('<html lang="' + lang + '">'))
    assert.equal(html.match(/<h1>/g)?.length, 1)
    assert.ok(!html.includes('noindex') && !html.includes('never-in-html') && !html.includes('undefined'))
    assert.ok(html.includes('rel="canonical" href="' + production.origin + path + '"'))
    for (const l of ['en', 'ru', 'x-default']) {
      assert.ok(
        html.includes(
          'hreflang="' +
            l +
            '" href="' +
            production.origin +
            pathFor(l === 'x-default' ? 'en' : l, id) +
            '"',
        ),
      )
    }
    const data = JSON.parse(html.match(/application\/ld\+json">(.*?)<\/script>/s)[1])
    assert.ok(data['@graph'].some((obj) => obj['@type'] === 'Organization'))
    if (guides.includes(id)) assert.ok(data['@graph'].some((obj) => obj['@type'] === 'Article'))
    titles.add(html.match(/<title>([^<]+)<\/title>/)[1])
    descriptions.add(html.match(/name="description" content="([^"]+)"/)[1])
    for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = new URL(href, production.origin + path)
      assert.equal(url.origin, production.origin)
      const target = files.get(url.pathname)
      assert.ok(target, 'missing ' + href + ' from ' + path)
      if (url.hash) assert.ok(target.includes('id="' + url.hash.slice(1) + '"'), href + ' from ' + path)
    }
    assert.ok(files.get('/sitemap.xml').includes('<loc>' + production.origin + path + '</loc>'))
  }
  for (const path of seen)
    for (const [, href] of files.get(path).matchAll(/<a [^>]*href="(\/[^"#]+)"/g)) {
      if (typeof files.get(href) === 'string' && href.endsWith('/')) seen.add(href)
    }
  assert.equal(seen.size, pages.length)
  assert.equal(titles.size, pages.length)
  assert.equal(descriptions.size, pages.length)
  assert.equal(files.get('/sitemap.xml').match(/<loc>/g).length, pages.length)
  assert.ok(files.get('/robots.txt').includes('Sitemap: https://studio.example/sitemap.xml'))
  assert.ok(![...files.keys()].some((key) => /research|prompt|\.env|\.sqlite/.test(key)))
})
test('Preview is unindexable, marketing disabled. Production needs a domain and storage', () => {
  const preview = compile(cfg)
  assert.match(preview.get('/ru/'), /noindex/)
  assert.ok(!preview.get('/sitemap.xml').includes('<loc>'))
  assert.ok(!preview.get('/en/').includes('data-analytics='))
  assert.throws(() => settings({}))
  assert.equal(accept(storage(production), production, sample).status, 503)
})
test('Require approved consent, validate on server and reject bots, invalid contacts and oversized data', () => {
  const db = storage(cfg)
  const custom = { ...cfg, consent: { ru: 'Test' }, policy: { ru: 'https://studio.example/doc' } }
  for (const override of [
    {},
    { consent: true, task: ' ' },
    { consent: true, contact: '@' },
    { consent: true, lang: 'none' },
    { consent: true, method: 'phone' },
    { consent: true, budget: 'x'.repeat(101) },
    { consent: true, website: 'bot' },
  ]) {
    assert.equal(accept(db, custom, { ...sample, ...override }).status, 422)
  }
  assert.ok(accept(db, custom, { ...sample, consent: true }).created)
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM leads').get().n, 1)
  db.close()
})
test('Repeats share a record, the server stores allowlisted attribution only', () => {
  const db = storage(cfg)
  const touch = {
    path: '/en/services/mvp-development/',
    source: 'google',
    gclid: '123',
    utm_term: 'booking',
    ignored: 'bad',
    utm_source: 'a@b.ru',
  }
  const a = accept(db, cfg, { ...sample, attribution: { first: touch, last: touch } })
  assert.equal(a.status, 201)
  for (const body of [sample, { ...sample, requestId: randomUUID() }]) {
    const result = accept(db, cfg, body)
    assert.equal(result.id, a.id)
    assert.equal(result.created, false)
  }
  assert.equal(accept(db, cfg, { ...sample, task: 'different' }).status, 409)
  const rows = db.prepare('SELECT * FROM leads').all()
  assert.equal(rows.length, 1)
  const first = JSON.parse(rows[0].payload).attribution.first
  assert.deepEqual(first, {
    path: touch.path,
    source: 'google',
    lang: 'en',
    gclid: '123',
    utm_term: 'booking',
  })
  db.close()
})
test('Marketing payloads exclude free text, unknown URLs, unconsented events and client-reported conversions', async (t) => {
  const config = {
    ...production,
    analytics: { ...production.analytics, ym: '123', ymSecret: 'fake-secret' },
  }
  const mock = t.mock.method(globalThis, 'fetch', async () => ({ ok: true }))
  const event = { ...sample, allowed: true, cid: '1700000000012345678', name: 'generate_lead' }
  await measure(config, event)
  await measure(config, { ...event, allowed: false }, true)
  await measure(config, { ...event, path: '/ru/?private=bad' }, true)
  assert.equal(mock.mock.callCount(), 0)
  await measure(config, event, true)
  assert.equal(mock.mock.callCount(), 2)
  for (const call of mock.mock.calls) {
    const body = String(call.arguments[1].body)
    assert.ok(body.includes('generate_lead'))
    assert.ok(!body.includes('synthetic') && !body.includes(sample.task))
  }
})

test('The SQLite file retains the enquiry after reconnecting and suppresses retries', async () => {
  const { mkdtempDisposableSync } = await import('node:fs')
  const { tmpdir } = await import('node:os')
  const { join } = await import('node:path')
  const folder = mkdtempDisposableSync(join(tmpdir(), 'abramov-db-test-'))
  const disk = { ...cfg, db: join(folder.path, 'synthetic.sqlite') }
  try {
    const db = storage(disk)
    const saved = accept(db, disk, sample)
    db.close()
    const reopened = storage(disk)
    assert.equal(reopened.prepare('SELECT id FROM leads').get().id, saved.id)
    assert.equal(accept(reopened, disk, sample).created, false)
    reopened.close()
  } finally {
    folder.remove()
  }
})

test('Unapproved work and unconfigured channels stay hidden. The MVP experiment uses one canonical address', () => {
  const withDraft = compile({
    ...production,
    variant: 'B',
    cases: [{ publicationApproved: false, ru: { title: 'Secret' } }],
  })
  assert.ok(!withDraft.get('/ru/').includes('Secret'))
  assert.ok(!withDraft.get('/ru/').includes('data-channel='))
  const html = withDraft.get('/ru/uslugi/mvp/')
  assert.ok(html.includes('Определить состав первой версии'))
  assert.ok(html.includes('rel="canonical" href="https://studio.example/ru/uslugi/mvp/"'))
})

test('Project pages have translated links, screenshots and the correct enquiry context', () => {
  for (const lang of ['ru', 'en']) {
    const home = files.get(pathFor(lang, 'home'))
    assert.ok(home.includes('id="projects"'))
    assert.ok(home.includes('id="scope"') && home.includes('id="demo"'))
    for (const [id, service, count] of [
      ['swell', 'sites', 4],
      ['cash', 'web', 2],
    ]) {
      const path = pathFor(lang, id)
      const page = files.get(path)
      for (const source of ['home', 'services', service])
        assert.ok(files.get(pathFor(lang, source)).includes('href="' + path + '"'))
      assert.equal(page.match(/data-enlarge/g).length, count)
      assert.ok(page.includes('value="' + service + '" selected'))
      assert.ok(page.includes('property="og:image"'))
      assert.ok(page.includes('href="' + pathFor(lang, service) + '"'))
    }
  }
})

test('Business analysis, CRM and ERP are discoverable and stored as a separate enquiry type', () => {
  const db = storage(cfg)
  try {
    for (const lang of ['ru', 'en']) {
      const path = pathFor(lang, 'business')
      for (const key of ['home', 'services', 'automation', 'web', 'pricing']) {
        assert.ok(files.get(pathFor(lang, key)).includes('href="' + path + '"'), key)
      }
      const html = files.get(path)
      assert.match(html, /<h1>[^<]*CRM[^<]*ERP/)
      assert.match(html, /предметную область|industry rules/)
      assert.match(html, /планирования ресурсов предприятия|enterprise resource planning/)
      assert.ok(html.includes('value="business" selected'))
      const result = accept(db, cfg, {
        ...sample,
        lang,
        path,
        task: 'Synthetic ' + lang,
        service: 'business',
        requestId: randomUUID(),
      })
      assert.equal(result.status, 201)
      const stored = JSON.parse(db.prepare('SELECT payload FROM leads WHERE id=?').get(result.id).payload)
      assert.equal(stored.service, 'business')
      assert.equal(stored.path, path)
    }
  } finally {
    db.close()
  }
})

test('Order simulator conserves stock through every route, including partial fulfilment and rollback', async () => {
  const { calculate } = await import('../public/order.js')
  for (let qty = 1; qty <= 24; qty++)
    for (const source of ['branch', 'buy']) {
      const draft = calculate(qty, source)
      const needed = Math.max(0, qty - 8)
      const buy = needed > 6 || (needed > 0 && source === 'buy')
      assert.equal(draft.wait, buy ? 3 : needed ? 1 : 0)
      assert.equal(draft.buy, buy)
      for (const split of needed ? [true, false] : [false]) {
        const actions = [
          'reserve',
          ...(split ? ['partial'] : []),
          ...(buy ? ['approve'] : []),
          ...(needed ? ['receive'] : []),
          'ship',
        ]
        for (let i = 1; i <= actions.length; i++) {
          const s = calculate(qty, source, actions.slice(0, i))
          assert.equal(s.incoming + s.reserved + s.sent, qty)
          assert.equal(s.a + s.b + s.incoming + s.reserved + s.sent, 14 + (buy ? needed : 0))
          assert.ok([s.a, s.b, s.reserved, s.incoming, s.sent].every((n) => n >= 0))
          assert.equal(s.actions.length, i)
        }
        const final = calculate(qty, source, actions)
        assert.equal(final.sent, qty)
        assert.equal(final.step, 'done')
        assert.equal(final.day, draft.wait)
        assert.deepEqual(calculate(qty, source, [...actions, 'ship']), final)
        assert.equal(calculate(qty, source, actions.slice(0, -1)).step, 'ready')
      }
    }
  assert.equal(calculate(12, 'buy', ['reserve', 'receive', 'ship']).sent, 0)
  assert.equal(calculate(12, 'branch', ['reserve', 'partial', 'partial']).sent, 8)
})
