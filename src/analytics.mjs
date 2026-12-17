import { pages, services } from './routes.mjs'
const goals = [
  'page_view',
  'select_task',
  'demo_start',
  'copy_plan',
  'contact_click',
  'form_start',
  'form_error',
]
const params = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'yclid',
  'gbraid',
  'wbraid',
  'msclkid',
]
const allowed = (value) => typeof value === 'string' && /^[\p{L}\d_ .~-]{1,128}$/u.test(value)
export function attribution(data) {
  if (!data || typeof data !== 'object') return null
  const result = {}
  for (const key of ['first', 'last']) {
    const item = data[key]
    const landing = pages.find((p) => p.path === item?.path)
    if (!landing) continue
    const clean = {
      path: landing.path,
      lang: landing.lang,
      source: allowed(item.source) ? item.source : 'direct',
    }
    for (const param of params) if (allowed(item[param])) clean[param] = item[param]
    if (Number.isSafeInteger(item.time) && item.time <= Date.now() + 60000) clean.time = item.time
    if (['A', 'B'].includes(item.variant)) clean.variant = item.variant
    result[key] = clean
  }
  return result.first ? result : null
}

// All event fields come from enums or our route map. Never forward the lead object.
export async function measure(config, event, confirmed = false) {
  const a = config.analytics
  const page = pages.find((p) => p.path === event?.path)
  if (
    config.test ||
    !page ||
    !a.languages.includes(page.lang) ||
    event.allowed !== true ||
    !/^\d{16,19}$/.test(String(event.cid)) ||
    !(confirmed ? event.name === 'generate_lead' : goals.includes(event.name))
  )
    return
  const url = config.origin + page.path
  const facts = {
    language: page.lang,
    page_location: url,
    section: page.id,
    variant: page.id === 'mvp' ? config.variant : 'none',
  }
  if (services.includes(event.service)) facts.service = event.service
  const requests = []
  if (a.ga && a.gaSecret) {
    const query = new URLSearchParams({ measurement_id: a.ga, api_secret: a.gaSecret })
    const body = JSON.stringify({
      client_id: String(event.cid),
      events: [{ name: event.name, params: facts }],
    })
    requests.push(
      fetch('https://www.google-analytics.com/mp/collect?' + query, {
        method: 'POST',
        body,
        signal: AbortSignal.timeout(3500),
      }),
    )
  }
  if (a.ym && a.ymSecret) {
    const body = new URLSearchParams({
      tid: a.ym,
      ms: a.ymSecret,
      cid: event.cid,
      dl: url,
      ...(event.name === 'page_view' ? { t: 'pageview' } : { t: 'event', ea: event.name }),
    })
    requests.push(
      fetch('https://mc.yandex.ru/collect', { method: 'POST', body, signal: AbortSignal.timeout(3500) }),
    )
  }
  await Promise.allSettled(requests)
}
