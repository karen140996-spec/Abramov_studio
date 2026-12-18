const paths = {
  zoom: '<circle cx="10" cy="10" r="7"/><path d="m15.3 15.3 5.7 5.7M7 10h6m-3-3v6"/>',
  play: '<path fill="none" stroke-width="1.9" d="M6 4.9q0-2 1.8-.95l12 7.1q1.65.95 0 1.9l-12 7.1Q6 21.1 6 19.1Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6.8V12l3.1 2"/>',
  person: '<circle cx="12" cy="7.5" r="3.7"/><path d="M5 20v-1a7 5 0 0 1 14 0v1"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M7 3v4M17 3v4"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2.6"/><path d="M16 5c0-1.4-.8-2-2.2-2H5.5A2.5 2.5 0 0 0 3 5.5V14q0 2 2 2"/>',
  tick: '<path d="m4 12 5 5L20 6"/>',
  menu: '<path d="M2 8h20M2 16h20"/>',
  plus: '<path d="M4 12h16M12 4v16"/>',
  code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  layers: '<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  box: '<path d="m12 2 10 5v10l-10 5-10-5V7zm0 20V12L2 7m20 0-10 5"/>',
  network:
    '<rect x="8" y="2" width="8" height="7" rx="1.4"/><rect x="1" y="15" width="8" height="7" rx="1.4"/><rect x="15" y="15" width="8" height="7" rx="1.4"/><path d="M12 9v3M5 15v-3h14v3"/>',
  tool: '<path d="M3 7h18M3 17h18"/><rect x="6" y="4" width="5" height="6" rx="1" fill="var(--paper)"/><rect x="13" y="14" width="5" height="6" rx="1" fill="var(--paper)"/>',
}
export const icon = (name) =>
  '<svg class="icon" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  paths[name] +
  '</svg>'
export const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
export function demo(t) {
  return `<div class="workbench" id="demo">
    <div class="draft">
      <div class="caption">${icon('code')} ${t('Демо · пример задачи', 'Demo · sample project')}</div>
      <div class="frame">
        <i></i><i></i><i></i><i></i>
        <div class="lesson">
          <img src="/tennis.webp" width="1080" height="360" alt="${t('Мяч и ракетка на грунтовом корте', 'Racket and ball on a clay court')}" fetchpriority="high">
          <div class="booking">
            <div id="choices">
              <label class="lesson-name"><span class="sr">${t('Занятие', 'Lesson')}</span><select id="lesson">
                <option>${t('Большой теннис', 'Tennis lesson')}</option><option>${t('Теннис в группе', 'Group tennis')}</option><option>${t('Теннис для детей', 'Junior tennis')}</option>
              </select></label>
              <div class="meta">${icon('clock')}<span id="duration">${t('60 минут', '60 minutes')}</span><span class="sep"></span>${icon('person')}<span id="format">${t('Индивидуально', 'Private')}</span></div>
              <label id="venue" hidden>${icon('pin')}<select id="place" aria-label="${t('Филиал', 'Location')}"><option>${t('Корт в парке', 'Park court')}</option><option>${t('Корт у реки', 'Riverside court')}</option></select></label>
              <div class="calendarline">${icon('calendar')}<span id="day"></span></div>
              <div id="slots" role="group" aria-label="${t('Доступное время', 'Class times')}"></div>
              <button type="button" class="btn book" id="book">${t('Подтвердить запись', 'Confirm booking')}</button>
            </div>
            <div id="result" aria-live="polite" hidden></div>
          </div>
        </div>
        <div class="pointer" aria-hidden="true"><svg width="38" height="42" viewBox="0 0 38 42"><path d="M3 2 34 25 18 26 9.5 39Z" fill="currentColor" stroke="white" stroke-width="2.4" stroke-linejoin="round"/></svg><span>${t('Вы', 'You')}</span></div>
      </div>
      <div class="widget-options">${toggle('payment', t('Добавить предоплату', 'Add prepayment'))}
      <a href="#scope">${t('Состав работ', 'View scope')}</a></div>
    </div>
    <noscript><p>${t('Клиент выбирает время, система проверяет место и подтверждает запись. Для интерактивного примера включите JavaScript.', 'The client picks a time. Availability is checked before booking. Enable JavaScript to interact.')}</p></noscript>
  </div>`
}
function toggle(id, label) {
  return `<label class="toggle"><input type="checkbox" role="switch" data-toggle="${id}"><span></span>${label}</label>`
}

export function proposal(t) {
  return `<section id="scope" class="split section">
    <div><p class="caption">${icon('code')}${t('Демо · пример задачи', 'Demo · sample project')}</p>
    <h2>${t('Как меняется объём разработки', 'What changes the scope?')}</h2>
    <p>${t('Добавьте функции к записи на тренировку. План обновится сразу, а новые сценарии можно проверить в демо.', 'Add features to the booking flow. See the plan change and try each new scenario in the demo.')}</p>
    <div class="toggles">${toggle('payment', t('Добавить предоплату', 'Add prepayment'))}${toggle('branches', t('Несколько филиалов', 'Multiple locations'))}</div>
    <a class="text-link" href="#demo" data-play>${icon('play')}${t('Проверить в демо', 'Try in the demo')}</a>
    <div class="more-examples"><h3>${t('Другие примеры', 'More examples')}</h3>
    <a href="${t('/ru/uslugi/crm-erp/', '/en/services/crm-erp-development/')}#example">${t('Оптовый заказ в CRM и ERP', 'A wholesale order across CRM and ERP')}</a>
    <a href="${t('/ru/uslugi/avtomatizatsiya/', '/en/services/workflow-automation/')}#example">${t('Согласование закупки', 'Purchase approvals')}</a>
    <a href="${t('/ru/uslugi/dorabotka/', '/en/services/software-modernization/')}#example">${t('Ошибка при оформлении заказа', 'A checkout failure')}</a></div></div>
    <div class="spec">
      <div id="plan" aria-live="polite">
        <h3>${t('Что войдёт в первую версию', 'First release')}</h3><p id="include">${t('Расписание, проверка свободных мест, создание и подтверждение записи.', 'Timetable, availability checks, reservation and confirmation.')}</p>
        <h3>${t('Что можно отложить', 'Can wait')}</h3><p id="later">${t('Предоплата и абонементы.', 'Prepayment and memberships.')}</p>
        <h3>${t('Что уточнить для оценки', 'Questions for the estimate')}</h3><p id="clarify">${t('Кто обновляет расписание?', 'Who manages the timetable?')}</p>
        <h3>${t('Как проверить пользу', 'How to measure impact')}</h3><p>${t('Доля начатых записей, дошедших до подтверждения.', 'The share of booking attempts that reach confirmation.')}</p>
      </div>
      <div class="actions"><button type="button" class="btn pale" data-copy="plan">${icon('copy')}${t('Скопировать план', 'Copy plan')}</button>
      <a href="#project" class="btn" id="usePlan">${t('Обсудить похожий проект', 'Discuss a similar project')}</a></div>
    </div>
  </section>`
}
export function orderExample(t, order) {
  const { sales, entry, warehouse, reply, scenarios: choices } = order
  const stage = (system, title, text) =>
    `<div class="order-stage"><dt><span>${system}</span>${title}</dt><dd>${text}</dd></div>`
  const alternatives = (index) => choices.map((row) => `<span>${row[index]}</span>`).join('')
  return `<section id="example" class="order-example" aria-labelledby="flow-title">
    <p class="caption">${icon('code')}${t('Демо · пример задачи', 'Demo · sample project')}</p>
    <h2 id="flow-title">${order.title}</h2>
    <p>${order.situation}</p>
    <fieldset>
      <legend class="sr">${t('Наличие товара на складе', 'Stock availability')}</legend>
      ${choices.map(([label], i) => `<label><input type="radio" name="stock" value="${i ? 'short' : 'full'}" ${i ? '' : 'checked'}><span>${label}</span></label>`).join('')}
    </fieldset>
    <dl aria-live="polite" aria-atomic="true">
      ${stage('CRM', sales, entry)}
      ${stage('ERP', warehouse, alternatives(1))}
      ${stage('CRM', reply, alternatives(2))}
    </dl>
  </section>`
}

export function projectForm(t, config, lang, labels, service) {
  const { test, channels, methods, about, consent, policy } = config
  const channelText = { email: 'Email', phone: t('Телефон', 'Phone'), telegram: 'Telegram' }
  const options = (values, text, selected) =>
    values
      .map((k) => `<option value="${k}" ${k === selected ? 'selected' : ''}>${text[k]}</option>`)
      .join('')
  const field = (id, label, limit, autofill = 'off') =>
    `<label>${label}<input name="${id}" maxlength="${limit}" autocomplete="${autofill}"></label>`
  return `<section id="project" class="section split">
    <div><h2>${t('Обсудить проект', 'Discuss your project')}</h2>
    <p>${t('Изучим задачу и свяжемся с вами, чтобы уточнить детали для оценки.', 'We’ll review your request and get in touch to clarify the details for an estimate.')}</p>
    ${about?.[lang] ? `<h3>${t('С кем вы будете обсуждать проект', 'Who you’ll speak with')}</h3><p>${esc(about[lang])}</p>` : ''}
    ${Object.entries(channels)
      .map(
        ([key, value]) =>
          `<a class="text-link" data-channel="${key}" href="${esc(value)}">${esc(value.replace(/^(mailto:|tel:|https:\/\/t.me\/)/, ''))}</a>`,
      )
      .join('')}
    ${test ? `<p class="notice">${t('Тестовый режим. Используйте вымышленные данные. Заявка останется в памяти локального сервера.', 'Test mode. Use fictional details. The request stays in local server memory.')}</p>` : ''}</div>
    <form id="inquiry" method="post" action="/api/leads" novalidate>
      <label>${t('Задача', 'Project description')}<textarea name="task" required rows="4" maxlength="5000" placeholder="${service === 'business' ? t('Например, менеджер вручную сверяет заказы со складом. Хотим видеть остатки и дату отгрузки в CRM.', 'Our sales team checks stock by calling the warehouse. We want to see availability and shipping dates in our CRM.') : t('Например, нужен кабинет, где клиенты видят статус заказа. Сейчас они звонят менеджеру.', 'We need a portal where customers can check their order status. Right now they call our sales team.')}"></textarea></label>
      <button type="button" data-clear hidden>${t('Убрать план', 'Remove plan')}</button>
      ${methods.length > 1 ? `<label>${t('Способ связи', 'Contact method')}<select name="method">${options(methods, channelText, 'email')}</select></label>` : '<input type="hidden" name="method" value="email">'}
      <label><span id="contact-label">Email</span><input name="contact" required maxlength="254" type="email" autocomplete="email" placeholder="name@example.com"></label>
      <label id="context" ${service ? '' : 'hidden'}>${t('Направление', 'Service')}<select name="service">${options(Object.keys(labels), labels, service || 'other')}</select></label>
      <details id="details"><summary>${t('Расширенный бриф · по желанию', 'Add project details · optional')}${icon('plus')}</summary>
      ${field('name', t('Имя', 'Name'), 100, 'name')}${field('company', t('Компания', 'Company'), 180, 'organization')}
      ${field('deadline', t('Желаемый срок', 'Target date'), 100)}${field('budget', t('Бюджет', 'Budget'), 100)}
      ${field('audience', t('Кто будет пользоваться продуктом?', 'Who will use it?'), 400)}
      ${field('stage', t('Что уже есть?', 'What have you built so far?'), 400)}
      ${field('features', t('Обязательные функции', 'Essential features'), 800)}
      ${field('limits', t('Ограничения', 'Constraints'), 600)}</details>
      <label class="honeypot" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
      <small>${t('Не указывайте пароли и ключи доступа.', 'Keep passwords and access keys out of this form.')}</small>
      ${policy[lang] ? `<a class="text-link" target="_blank" rel="noopener" href="${esc(policy[lang])}">${t('Обработка данных', 'Privacy notice')}</a>` : ''}
      ${consent[lang] ? `<label class="check"><input type="checkbox" name="consent" required>${esc(consent[lang])}</label>` : ''}
      <button class="btn" type="submit">${t('Отправить заявку', 'Send enquiry')}</button>
      <noscript>${t('Для отправки требуется JavaScript.', 'Enable JavaScript to send an enquiry.')}</noscript>
      <p role="status" tabindex="-1" id="form-message"></p>
    </form>
  </section>`
}
