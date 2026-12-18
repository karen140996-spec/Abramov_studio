import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createRequire } from 'node:module'
import { chromium } from 'playwright'
import { start } from '../server.mjs'
import { settings } from '../src/config.mjs'
import { pages } from '../src/routes.mjs'
const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js')
const config = settings(
  { PORT: '4685', CONSENT_EN: 'Synthetic test only', PRIVACY_EN: 'https://example.org/document' },
  true,
)
// Explicit test server, no external recipients or counters.
config.analytics.languages = ['ru', 'en']
const conversions = []
const server = start(config, (_, event, confirmed) => {
  if (confirmed && event.allowed === true && event.name === 'generate_lead') conversions.push(event)
})
await once(server, 'listening')
let browser
const failures = new Set()
const { origin } = config
try {
  browser = await chromium.launch()
  const context = await browser.newContext({
    baseURL: origin,
    reducedMotion: 'reduce',
    permissions: ['clipboard-write', 'clipboard-read'],
  })
  const page = await context.newPage()
  page.setDefaultTimeout(4000)
  page.on('pageerror', (e) => failures.add(String(e)))
  page.on('request', (r) => {
    if (!r.url().startsWith(origin + '/')) failures.add('Unexpected request ' + r.url())
  })
  await page.addInitScript(() => {
    window.stats = { lcp: 0, cls: 0 }
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) window.stats.lcp = Math.round(e.startTime)
    }).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) if (!e.hadRecentInput) window.stats.cls += e.value
    }).observe({ type: 'layout-shift', buffered: true })
  })
  const setWidth = (width) => page.setViewportSize({ width, height: width > 800 ? 900 : 844 })
  const visit = async (url) => {
    const r = await page.goto(url)
    await page.evaluate(() => document.fonts.ready)
    return r.status()
  }
  const checkWidth = async (w) => {
    const issues = await page.evaluate(() => {
      const sw = document.documentElement.scrollWidth
      const bad = [
        ...document.querySelectorAll(
          'h1,h2,h3,p,button,summary,select,.order-head,.sourcing,.sim-switch,.bar',
        ),
      ]
        .filter((e) => e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 2)
        .map((e) => e.tagName + ' ' + e.textContent.trim().slice(0, 32))
      return sw > innerWidth ? ['page ' + sw, ...bad] : bad
    })
    if (issues.length) failures.add(new URL(page.url()).pathname + ' ' + w + 'px: ' + issues.join(', '))
  }
  const audit = async () => {
    await page.route(
      '/test-axe.js',
      (route) => route.fulfill({ path: axe, contentType: 'text/javascript' }),
      { times: 1 },
    )
    await page.addScriptTag({ url: '/test-axe.js' })
    const violations = await page.evaluate(async () => {
      const a = await window.axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      })
      return a.violations.map((v) => v.id + ' ' + v.nodes.map((n) => n.target.join(',')).join(' '))
    })
    for (const item of violations) failures.add('axe ' + new URL(page.url()).pathname + ' ' + item)
  }
  const redirect = await context.request.get('/?utm_source=qa', { maxRedirects: 0 })
  assert.equal(redirect.status(), 308)
  assert.equal(redirect.headers().location, '/ru/?utm_source=qa')
  for (const key of ['/robots.txt', '/sitemap.xml'])
    assert.equal((await context.request.get(key)).status(), 200)
  for (const key of ['/en/404/', '/ru/404/', '/Abramov-Studio-prompt.md', '/.env', '/server.mjs']) {
    assert.equal(await visit(key), 404)
    assert.equal(await page.locator('html').getAttribute('lang'), key.startsWith('/en/') ? 'en' : 'ru')
  }
  for (const { path, lang, id } of pages) {
    const width = lang === 'ru' ? 1366 : 390
    await setWidth(width)
    assert.equal(await visit(path), 200)
    await checkWidth(width)
    if (id === 'home') {
      await page.waitForSelector('#slots button')
      await page.waitForTimeout(280)
      console.log('Local lab', width, await page.evaluate(() => window.stats))
    }
    if (['home', 'business', 'mvp', 'platform', 'pricing', 'contact', 'cash', 'swell'].includes(id))
      await audit()
    for (const w of id === 'home'
      ? [320, 360, 375, 390, 430, 580, 590, 768, 801, 844, 940, 1024, 1051, 1160, 1280, 1440, 1920]
      : [320, 390, 801, 1440]) {
      await setWidth(w)
      await checkWidth(w)
    }
    const body = await page.innerText('body')
    if (lang === 'en' && /[а-яё]/i.test(body)) failures.add('Unexpected Cyrillic: ' + path)
  }
  console.log('Pages, redirects, accessibility and breakpoints checked.', [...failures])
  const get = (s) => page.locator(s)
  const click = (s) => get(s).click()
  for (const lang of ['ru', 'en']) {
    await setWidth(lang === 'ru' ? 390 : 1366)
    for (const [key, service, count] of [
      ['cash', 'web', 2],
      ['swell', 'sites', 4],
    ]) {
      const { path: projectPath } = pages.find((p) => p.lang === lang && p.id === key)
      await visit('/' + lang + '/')
      if (lang === 'ru') await click('.menu-btn')
      await click('#menu a[href$="#projects"]')
      await page.waitForURL('**/#projects')
      await click('#projects a[href="' + projectPath + '"]')
      await page.waitForURL(origin + projectPath)
      const gallery = get('[data-enlarge]')
      assert.equal(await gallery.count(), count)
      for (const link of await gallery.all()) {
        await link.focus()
        await page.keyboard.press('Enter')
        await page.waitForSelector('dialog[open] img')
        const img = get('dialog img')
        await img.evaluate((el) => el.decode())
        assert.equal(await img.getAttribute('src'), await link.getAttribute('href'))
        assert.ok(
          await img.evaluate((el) => el.naturalWidth > 0 && el.getBoundingClientRect().width <= innerWidth),
        )
        await page.keyboard.press('Escape')
        assert.ok(await link.evaluate((el) => document.activeElement === el))
      }
      await click('.work-hero [data-discuss]')
      assert.equal(await get('[name=service]').inputValue(), service)
      await click('header [data-lang]')
      const alternate = pages.find((p) => p.lang !== lang && p.id === key)
      await page.waitForURL(origin + alternate.path + '#project')
      assert.equal(await get('[name=service]').inputValue(), service)
    }
  }
  await setWidth(390)
  await visit('/ru/')
  await get('.menu-btn').focus()
  await page.keyboard.press('Enter')
  assert.equal(await page.evaluate(() => document.activeElement.closest('nav')?.id), 'menu')
  await page.keyboard.press('Escape')
  assert.equal(await get('.menu-btn').getAttribute('aria-expanded'), 'false')
  for (const lang of ['ru', 'en']) {
    await setWidth(lang === 'ru' ? 390 : 1440)
    await visit('/' + lang + '/')
    await click('.pitch [data-launch-order]')
    await page.waitForSelector('.sim-window[open]')
    await audit()
    const orderButton = (name) => get('[data-order="' + name + '"]')
    const runStep = async (real) => {
      assert.equal(await orderButton('next').getAttribute('data-next'), real)
      await orderButton('next').click()
    }
    await get('#order-count').fill('24')
    assert.equal(await orderButton('branch').isDisabled(), true)
    assert.equal(await orderButton('buy').getAttribute('aria-pressed'), 'true')
    await runStep('reserve')
    await orderButton('partial').click()
    await checkWidth(lang === 'ru' ? 390 : 1440)
    await runStep('approve')
    await runStep('receive')
    assert.equal(await get('[data-stat="reserved"]').innerText(), '16')
    await runStep('ship')
    assert.equal(await get('.tag-client b').innerText(), '24')
    assert.match(await get('.activity-list').innerText(), /CRM/)
    await runStep('brief')
    await click('[data-copy="order-plan"]')
    const processText = await page.evaluate(() => navigator.clipboard.readText())
    assert.match(processText, /закупки|purchase/)
    assert.match(processText, /частями|split/)
    await click('[data-sim-brief]')
    await page.waitForURL('**/#project')
    assert.equal(await get('[name=task]').inputValue(), processText)
    assert.equal(await get('[name=service]').inputValue(), 'business')
    await click('.pitch [data-discuss]')
    assert.equal(await get('[name=task]').inputValue(), '')
    await orderButton('undo').click()
    assert.equal(await get('.tag-client b').innerText(), '8')
    await orderButton('reset').click()
    await get('#order-count').fill('8')
    assert.equal(await get('.sourcing').isVisible(), false)
    await runStep('reserve')
    await runStep('ship')
    assert.equal(await get('.tag-client b').innerText(), '8')
    await orderButton('reset').click()
    await click('.expand-sim')
    await page.keyboard.press('Escape')
    assert.equal(await get('.sim-window').isVisible(), false)
    assert.equal(await get('.expand-sim').evaluate((el) => el === document.activeElement), true)
    await get('#booking').scrollIntoViewIfNeeded()
    await get('#lesson').selectOption({ index: 1 })
    await get('#day select').selectOption({ index: 1 })
    assert.equal(await get('#slots :disabled').count(), 1)
    await get('#slots button:not(:disabled)').last().click()
    await click('#book')
    assert.match(await get('#result h3').innerText(), /confirmed|подтверждена/)
    await click('#result button')
    await click('[data-toggle=branches]')
    const old = await get('#slots').innerText()
    await get('#place').selectOption({ index: 1 })
    assert.notEqual(await get('#slots').innerText(), old)
    await click('#scope [data-toggle=payment]')
    await click('#book')
    await click('#result button:nth-of-type(2)')
    assert.match(await get('#result h3').innerText(), /не прошла|failed/)
    await click('#result button:first-of-type')
    await click('#result button:first-of-type')
    assert.match(await get('#result h3').innerText(), /confirmed|подтверждена/)
    await click('[data-copy=plan]')
    const text = await page.evaluate(() => navigator.clipboard.readText())
    assert.match(text, /возврат|refund/)
    assert.match(text, /филиал|location/)
    await click('#usePlan')
    assert.ok((await get('[name=task]').inputValue()).includes(text))
    await get('[name=task]').fill('Sample change')
    await click('.pitch [data-discuss]')
    assert.equal(await get('[name=task]').inputValue(), '')
  }
  await setWidth(390)
  await visit('/ru/kontakty/')
  await click('form [type=submit]')
  assert.match(await get('#form-message').innerText(), /Опишите/)
  await get('[name=task]').fill('Synthetic short request')
  await get('[name=contact]').fill('sample@example.org')
  const save = async () => {
    const response = page.waitForResponse('**/api/leads')
    await click('form [type=submit]')
    return await response
  }
  assert.equal((await save()).status(), 201)
  await page.waitForFunction(() => document.querySelector('#form-message').textContent.includes('локально'))
  await page.evaluate(() => sessionStorage.clear())
  await visit('/ru/uslugi/mvp/?utm_source=test&utm_campaign=alpha&bad=ignore&yclid=123')
  await get('[name=task]').fill('Synthetic request')
  await get('[name=contact]').fill('test@example.org')
  await click('#details summary')
  await get('[name=audience]').fill('Test users')
  await click('[data-allow="yes"]')
  await click('header [data-lang]')
  await page.waitForURL('**/en/services/mvp-development/')
  assert.equal(await get('[name=task]').inputValue(), 'Synthetic request')
  assert.equal(await get('[name=audience]').inputValue(), 'Test users')
  assert.equal(await get('[name=service]').inputValue(), 'mvp')
  assert.equal(await get('[name=consent]').isChecked(), false)
  await click('form [type=submit]')
  assert.match(await get('#form-message').innerText(), /consent/)
  await get('[name=consent]').check()
  await page.route('**/api/leads', (route) => route.fulfill({ status: 503, body: '' }), { times: 1 })
  assert.equal((await save()).status(), 503)
  assert.equal(conversions.length, 0)
  await page.waitForFunction(() =>
    document.querySelector('#form-message').textContent.includes('try again'),
  )
  assert.equal(await get('[name=task]').inputValue(), 'Synthetic request')
  const success = await save()
  assert.equal(success.status(), 201)
  const data = success.request().postDataJSON()
  assert.ok(data.allowed)
  assert.equal(data.attribution.first.utm_source, 'test')
  assert.equal(data.attribution.last.yclid, '123')
  assert.equal(data.attribution.last.bad, undefined)
  assert.equal(data.attribution.first.lang, 'ru')
  const replay = await context.request.post('/api/leads', { headers: { Origin: origin }, data })
  assert.equal(replay.status(), 200)
  assert.equal((await replay.json()).created, false)
  assert.equal(
    (
      await context.request.post('/api/leads', { headers: { Origin: 'https://example.org' }, data })
    ).status(),
    403,
  )
  await page.reload()
  assert.equal(await get('#form-message').innerText(), '')
  assert.equal(conversions.length, 1)
  assert.equal(conversions[0].path, '/en/services/mvp-development/')
  assert.ok(!JSON.stringify(conversions).includes('example.org'))
  await click('.privacy summary')
  await click('[data-allow="no"]')
  assert.equal(await page.evaluate(() => sessionStorage.getItem('attribution')), null)
  await click('footer nav a[href="/en/contact/"]')
  await page.waitForURL('**/en/contact/')
  assert.equal(await get('[name=service]').inputValue(), 'mvp')
  await get('[name=task]').fill('Declined analytics')
  await get('[name=contact]').fill('sample@example.org')
  await get('[name=consent]').check()
  const declined = await save()
  assert.equal(declined.status(), 201)
  assert.equal(declined.request().postDataJSON().allowed, false)
  assert.equal(declined.request().postDataJSON().attribution, undefined)
  assert.equal(conversions.length, 1)
  // A buyer can come from the first screen without knowing which system they need.
  await setWidth(390)
  await visit('/ru/')
  await click('.pitch [data-task="business"]')
  await page.waitForURL('**/ru/uslugi/crm-erp/')
  await get('[data-order=branch]').focus()
  await page.keyboard.press('Enter')
  await click('[data-order=next]')
  assert.equal(await get('[data-stat=b]').innerText(), '2')
  assert.equal(await get('[data-stat=reserved]').innerText(), '8')
  assert.equal(await get('[data-order=next]').getAttribute('data-next'), 'receive')
  await click('.business-hero [data-discuss]')
  assert.equal(await get('[name=service]').inputValue(), 'business')
  await get('[name=task]').fill('Test wholesale process')
  await click('header [data-lang]')
  await page.waitForURL('**/en/services/crm-erp-development/#project')
  assert.equal(await get('[name=task]').inputValue(), 'Test wholesale process')
  assert.equal(await get('[name=service]').inputValue(), 'business')
  assert.equal(await get('[data-order=next]').getAttribute('data-next'), 'receive')
  assert.equal(await get('[data-stat=b]').innerText(), '2')
  await click('[data-order=next]')
  assert.equal(await get('[data-stat=reserved]').innerText(), '12')
  await click('[data-order=next]')
  assert.equal(await get('.tag-client b').innerText(), '12')
  await get('[name=contact]').fill('business@example.org')
  await get('[name=consent]').check()
  const order = await save()
  assert.equal(order.status(), 201)
  assert.equal(order.request().postDataJSON().service, 'business')
  assert.equal(conversions.length, 1)
  const plain = await browser.newPage({ javaScriptEnabled: false })
  await plain.goto(origin + '/ru/')
  assert.match(await plain.innerText('main'), /Клиент выбирает время/)
  assert.match(await plain.innerText('main'), /основном складе/)
  await plain.close()
  assert.deepEqual([...failures], [])
  console.log(
    'Both languages, keyboard, bookings, paid and failed paths, plan, forms, context, consent, retry and duplicate checks passed.',
  )
} finally {
  await browser?.close()
  server.closeAllConnections()
  server.close()
}
