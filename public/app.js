const $ = (s) => document.querySelector(s)
const $$ = (s) => document.querySelectorAll(s)
const lang = document.documentElement.lang
const t = (ru, en) => (lang === 'ru' ? ru : en)
const page = document.body.dataset
const read = (k) => {
  try {
    return JSON.parse(sessionStorage.getItem(k))
  } catch {
    return null
  }
}
const save = (k, v) => {
  try {
    sessionStorage.setItem(k, JSON.stringify(v))
  } catch {}
}
const discard = (k) => {
  try {
    sessionStorage.removeItem(k)
  } catch {}
}
const menu = $('.menu-btn')
function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  $('#menu').classList.toggle('open', open)
}
menu.onclick = () => {
  const open = menu.getAttribute('aria-expanded') === 'false'
  showMenu(open)
  if (open) $('#menu a').focus()
}
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) showMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    showMenu(false)
    menu.focus()
  }
})
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('header')) showMenu(false)
})
const privacy = $('.privacy')
let allowed = !!privacy && read('analytics') === true
let cid
let attribution
const path = location.pathname
function source() {
  const touch = { path, lang, time: Date.now(), variant: page.variant }
  const query = new URLSearchParams(location.search)
  for (const key of [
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
  ]) {
    const v = query.get(key)
    if (v && /^[\p{L}\d_ .~-]{1,128}$/u.test(v)) touch[key] = v
  }
  const host = URL.canParse(document.referrer) ? new URL(document.referrer).hostname : ''
  touch.source =
    touch.utm_source ||
    (touch.yclid ? 'yandex' : touch.gclid ? 'google' : host && host !== location.hostname ? host : 'direct')
  const old = read('attribution')
  attribution = {
    first: old?.first || touch,
    last: old?.last && touch.source === 'direct' && !touch.utm_campaign ? old.last : touch,
  }
  save('attribution', attribution)
}
const post = (url, data, extra = {}) =>
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    ...extra,
  })
function track(name, service) {
  if (allowed)
    post('/api/events', { name, cid, path, allowed, service }, { keepalive: true }).catch(() => {})
}
function enable() {
  cid =
    read('visitor') ||
    Date.now() + String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, '0')
  save('visitor', cid)
  source()
  track('page_view')
}
if (allowed) enable()
else if (!privacy && page.test === 'true' && page.page !== 'missing') source()
if (privacy) {
  const status = privacy.querySelector('[role=status]')
  const details = privacy.querySelector('details')
  details.open = read('analytics') === null
  const report = () => {
    status.textContent = allowed
      ? t('Аналитика разрешена.', 'Analytics allowed.')
      : t('Аналитика выключена.', 'Analytics off.')
  }
  report()
  for (const btn of $$('[data-allow]'))
    btn.onclick = () => {
      const before = allowed
      allowed = btn.dataset.allow === 'yes'
      save('analytics', allowed)
      if (allowed && !before) enable()
      if (!allowed) {
        discard('visitor')
        discard('attribution')
        cid = attribution = undefined
      }
      report()
      details.open = false
      privacy.querySelector('summary').focus()
    }
}
for (const link of $$('[data-task]'))
  link.addEventListener('click', () => track('select_task', link.dataset.task))
for (const link of $$('[data-channel]')) link.onclick = () => track('contact_click')
function textFrom(id) {
  return [...document.getElementById(id).children].map((x) => x.textContent).join('\n')
}
for (const btn of $$('[data-copy]')) {
  const label = btn.innerHTML
  let timer
  btn.onclick = async () => {
    const text = textFrom(btn.dataset.copy)
    let success = false
    try {
      await navigator.clipboard.writeText(text)
      success = true
    } catch {
      const node = document.createElement('textarea')
      node.value = text
      node.className = 'sr'
      document.body.append(node)
      node.select()
      try {
        success = document.execCommand('copy')
      } catch {}
      node.remove()
      btn.focus()
    }
    if (success && ['plan', 'order-plan'].includes(btn.dataset.copy)) track('copy_plan')
    btn.textContent = success
      ? t('Скопировано', 'Copied')
      : t('Скопируйте текст вручную', 'Select and copy the text')
    clearTimeout(timer)
    timer = setTimeout(() => {
      btn.innerHTML = label
    }, 2400)
  }
}

const form = $('#inquiry')
if (form) setupForm()
async function setupForm() {
  const fields = form.elements
  const message = $('#form-message')
  const view = $('#details')
  const clear = $('[data-clear]')
  if (page.page === 'contact') {
    const service = read('contactContext')
    discard('contactContext')
    if (service && service.until > Date.now() && service.value !== 'other') {
      fields.service.value = service.value
      $('#context').hidden = false
    }
  }
  for (const link of $$('nav a[href="/ru/kontakty/"],nav a[href="/en/contact/"]')) {
    link.onclick = () => save('contactContext', { value: fields.service.value, until: Date.now() + 60000 })
  }
  const original = fields.service.value
  let usingPlan = false,
    started = false,
    pending = false,
    requestId = crypto.randomUUID()
  let demo, order
  function populateMethod() {
    const method = fields.method.value
    const options = {
      email: ['Email', 'email', 'name@example.com'],
      phone: [t('Телефон', 'Phone'), 'tel', '+7 900 000 00 00'],
      telegram: ['Telegram', 'text', '@username'],
    }
    const [label, type, placeholder] = options[method]
    $('#contact-label').textContent = label
    fields.contact.type = type
    fields.contact.placeholder = placeholder
    fields.contact.autocomplete = type === 'text' ? 'off' : type
  }
  function cleanPlan() {
    if (!usingPlan) return
    usingPlan = false
    clear.hidden = true
    fields.task.value = ''
    fields.service.value = original
    $('#context').hidden = original === 'other'
    requestId = crypto.randomUUID()
  }
  const planText = (type) =>
    type === 'business'
      ? textFrom('order-plan')
      : t('Онлайн-запись на занятие', 'Online lesson booking') + '\n\n' + textFrom('plan')
  function describe(type) {
    fields.task.value = planText(type)
    clear.hidden = false
    usingPlan = type
    message.textContent = ''
    fields.service.value = type
    $('#context').hidden = false
    requestId = crypto.randomUUID()
  }
  fields.service.onchange = () => track('select_task', fields.service.value)
  fields.method.onchange = populateMethod
  populateMethod()
  clear.onclick = () => {
    cleanPlan()
    fields.task.focus()
  }
  for (const link of $$('[data-discuss],[data-other]'))
    link.onclick = () => {
      cleanPlan()
      message.textContent = ''
      if (link.hasAttribute('data-other')) {
        fields.service.value = 'other'
        $('#context').hidden = false
        track('select_task')
      }
    }
  function fail(text, el) {
    track('form_error')
    message.textContent = text
    message.className = 'error'
    if (el) {
      el.setAttribute('aria-invalid', 'true')
      el.setAttribute('aria-describedby', 'form-message')
      el.focus()
    } else message.focus()
  }
  form.oninput = (e) => {
    if (!started) {
      started = true
      track('form_start')
    }
    requestId = crypto.randomUUID()
    message.textContent = ''
    e.target.removeAttribute('aria-invalid')
  }
  form.onsubmit = async (e) => {
    e.preventDefault()
    if (pending) return
    if (!fields.task.value.trim()) return fail(t('Опишите задачу.', 'Describe your project.'), fields.task)
    if (
      !fields.contact.value.trim() ||
      !fields.contact.validity.valid ||
      (fields.method.value === 'email' &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.contact.value.trim())) ||
      (fields.method.value === 'phone' && !/^\+?\d[\d ()-]{5,20}\d$/.test(fields.contact.value.trim())) ||
      (fields.method.value === 'telegram' &&
        !/^@?[A-Za-z][A-Za-z0-9_]{4,31}$/.test(fields.contact.value.trim()))
    )
      return fail(t('Проверьте контакт для связи.', 'Check your contact details.'), fields.contact)
    if (fields.consent && !fields.consent.checked)
      return fail(t('Подтвердите согласие.', 'Please confirm your consent.'), fields.consent)
    const data = {
      ...Object.fromEntries(new FormData(form)),
      lang,
      path,
      requestId,
      consent: !!fields.consent?.checked,
      allowed,
      cid,
      attribution,
    }
    pending = true
    for (const el of fields) el.disabled = true
    message.className = ''
    message.textContent = t('Отправляем…', 'Sending…')
    try {
      const response = await post('/api/leads', data, { signal: AbortSignal.timeout(12000) })
      if (!response.ok) throw Error()
      const result = await response.json()
      if (!result.ok || !result.id) throw Error()
      form.reset()
      cleanPlan()
      populateMethod()
      view.open = false
      discard('transfer')
      started = false
      requestId = crypto.randomUUID()
      message.textContent =
        page.test === 'true'
          ? t('Тестовая заявка сохранена локально.', 'Test enquiry saved locally.')
          : result.created
            ? t('Заявка получена. Спасибо!', 'Thank you. Enquiry received.')
            : t('Заявка уже получена.', 'We already received this enquiry.')
      message.focus()
    } catch {
      fail(
        t(
          'Не удалось отправить. Данные сохранены в форме. Попробуйте ещё раз.',
          'Couldn’t send. Your details are still here. Please try again.',
        ),
      )
      const alternative = $('[data-channel]')
      if (alternative) message.append(' ', alternative.cloneNode(true))
    } finally {
      pending = false
      for (const el of fields) el.disabled = false
    }
  }
  const handover = read('transfer')
  discard('transfer')
  if (handover?.page === page.page && handover.until > Date.now()) {
    for (const [key, value] of Object.entries(handover.data))
      if (fields[key] && key !== 'consent') fields[key].value = value
    populateMethod()
    usingPlan = handover.usingPlan
    clear.hidden = !usingPlan
    view.open = handover.show
    requestId = handover.id
    $('#context').hidden = handover.hidden
  }
  for (const link of $$('[data-lang]')) {
    link.onclick = (e) => {
      if (pending) {
        e.preventDefault()
        message.focus()
        return
      }
      const data = Object.fromEntries(new FormData(form))
      delete data.consent
      save('transfer', {
        page: page.page,
        until: Date.now() + 120000,
        data,
        usingPlan,
        show: view.open,
        id: requestId,
        hidden: $('#context').hidden,
        order: order?.save(),
        demo: demo?.save(),
        auto: usingPlan && fields.task.value === planText(usingPlan),
      })
      link.hash = location.hash
    }
  }
  const restored = handover?.page === page.page && handover.until > Date.now() ? handover : null
  if ($('.logistics')) {
    const { initOrder } = await import('./order.js')
    order = initOrder(t, track, restored?.order, () => describe('business'))
  }
  if ($('#booking')) {
    demo = (await import('./demo.js')).initDemo(t, track)
    if (restored?.demo) demo.restore(restored.demo)
    $('#usePlan').onclick = () => describe('web')
  }
  if (restored?.auto) fields.task.value = planText(usingPlan)
}

const viewer = $('#screen-viewer')
if (viewer && typeof viewer.showModal === 'function') {
  for (const link of $$('[data-enlarge]')) {
    link.setAttribute('aria-haspopup', 'dialog')
    link.onclick = (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      const img = link.querySelector('img').cloneNode()
      img.loading = 'eager'
      viewer.querySelector('.viewer-image').replaceChildren(img)
      viewer.querySelector('a').href = link.href
      viewer.showModal()
    }
  }
  viewer.querySelector('button').onclick = () => viewer.close()
  viewer.onclick = (e) => {
    if (e.target === viewer) viewer.close()
  }
}
