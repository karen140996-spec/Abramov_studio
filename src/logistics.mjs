// Coordinates use a common isometric ground plane. The three endpoints and
// their connecting routes have the same positions at every viewport size.
function building(x, y, w, d, h, kind) {
  const shop = kind === 'shop'
  const [roof, front, side, trim] = shop
    ? ['#ffcb79', '#fff0dc', '#ebc797', '#e45c22']
    : kind === 'hub'
      ? ['#689cff', '#3264db', '#1c44a1', '#143988']
      : ['#fdfefe', '#e1eafa', '#b3c8e6', '#4469af']
  const left = 'matrix(1 .5 0 1 0 0)'
  const right = 'matrix(1 -.5 0 1 0 0)'
  const strips = (n, render) => Array.from({ length: n }, (_, i) => render(i)).join('')
  const door = (offset) => `<g transform="translate(${offset} -22)">
    <rect x="-2" y="-2" height="24" width="19" fill="${trim}"/>
    <rect height="22" width="15" fill="#273d60"/>
    <rect height="12" width="15" fill="#f6faff"/>
    ${strips(4, (i) => `<path d="M0 ${2 + i * 2.5}h15" stroke="#b7cce1"/>`)}
    <path d="M-2 18v4m19-4v4" stroke="#ffaf2d" stroke-width="2"/>
  </g>`
  return `<g transform="translate(${x} ${y})">
    <path transform="translate(8 5)" d="M0 0l-${w} -${w / 2} ${d} -${d / 2} ${w} ${w / 2}Z" fill="#5977ad" opacity=".19" filter="url(#map-soft)"/>
    <path d="M0 2l-${w + 7} -${(w + 7) / 2} ${d + 5} -${(d + 5) / 2} ${w + 7} ${(w + 7) / 2}Z" fill="#bdcfe3"/>
    <g transform="${left}">
      <path d="M0 0h-${w}v-${h}h${w}Z" fill="${front}"/>
      ${strips(Math.floor(w / 4), (i) => `<path d="M-${2 + i * 4} 0v-${h}" stroke="${trim}" opacity=".15"/>`)}
      <path d="M0 -${h - 5}h-${w}" stroke="${trim}" stroke-width="3"/>
      ${
        shop
          ? `<rect x="-55" y="-27" width="49" height="23" fill="#233e59"/>
        ${strips(5, (i) => `<path d="M-${51 - i * 10} -24v18" stroke="#74bbd0" stroke-width="8"/>`)}
        ${strips(10, (i) => `<path d="M${-55 + i * 5} -30h5l-5 11v3h-5v-3Z" fill="${i % 2 ? '#fff' : '#fa7137'}"/>`)}
        <path d="M-55 -5h49" stroke="white" stroke-width="2"/>`
          : door(-w + 7) + door(-w + 31) + (w >= 68 ? door(-w + 54) : '')
      }
    </g>
    <g transform="${right}">
      <path d="M0 0h${d}v-${h}H0Z" fill="${side}"/>
      ${strips(Math.floor(d / 5), (i) => `<path d="M${3 + i * 5} 0v-${h}" stroke="${trim}" opacity=".28"/>`)}
      <path d="M0 -${h - 5}h${d}" stroke="${trim}" stroke-width="3"/>
      <rect x="6" y="-24" width="${d - 12}" height="9" fill="#294367"/>
      ${strips(Math.floor((d - 10) / 7), (i) => `<rect x="${7 + i * 7}" y="-23" width="5" height="7" fill="#9ddcff"/>`)}
      <path d="M0 -2h${d}" stroke="${trim}" stroke-width="4"/>
    </g>
    <g transform="translate(0 -${h}) matrix(1 .5 1 -.5 0 0)">
      <rect x="-${w + 2}" y="-2" width="${w + 4}" height="${d + 4}" rx="1" fill="${roof}" stroke="white" stroke-width="1.5"/>
      ${strips(Math.floor(w / 6), (i) => `<path d="M-${3 + i * 6} 0v${d}" stroke="${trim}" opacity=".18"/>`)}
      ${[0, 1].map((i) => `<rect x="-${w - 7}" y="${8 + i * 14}" width="${w - 14}" height="6" fill="${shop ? '#ffe6ad' : '#c1dffc'}" stroke="${trim}" stroke-width=".65"/>`).join('')}
    </g>
  </g>`
}

function logisticsMap(t) {
  const road = 'M158 115L265 169Q278 176 292 169L399 115'
  const inbound = 'M242 67L158 109'
  return `<div class="route-map" aria-hidden="true">
  <svg viewBox="0 0 550 202" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="map-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
      <pattern id="iso-ground" width="64" height="32" patternUnits="userSpaceOnUse"><path d="M0 0L64 32M0 32L64 0" stroke="#b1c8e9" opacity=".32" stroke-width=".8"/></pattern>
      <g id="map-tree">
        <ellipse rx="9" ry="4.5" cx="3" fill="#9cb5ca" opacity=".38"/>
        <path d="M0 0v-18" stroke="#68858a" stroke-width="2.7"/>
        <path d="M0 -4c-13 0-7-23-1-25 7-2 15 24 1 25" fill="#58af96"/>
        <path d="M0 -4c11-1 8-22-1-25 4 4 5 17 1 25" fill="#32896f"/>
      </g>
      <g id="parcel"><path d="M0 0l-8-4v-9l8-4 8 4v9z" fill="#e8953e"/><path d="M0 0v-9l8-4v9z" fill="#ba6720"/><path d="M0-9l-8-4 8-4 8 4z" fill="#ffd186"/><path d="M-4-15l8 4v3" stroke="#fff0b8" stroke-width="2"/></g>
      <g id="map-truck">
        <path d="M-26 0l30 15 23-12-32-15z" fill="#5e7aa0" opacity=".23"/>
        <path d="M-23-4l29 15 17-9-29-15z" fill="#29364d"/>
        <g fill="#182444" stroke-width="2.7" stroke="#475675"><ellipse cx="-16" cy="-2" rx="3" ry="4"/><ellipse cx="1" cy="7" rx="3" ry="4"/></g>
        <path d="M-24-5v-17l20 10v17z" fill="#3167ed"/><path d="M-24-22l15-8 20 10-15 8z" fill="#689cff"/><path d="M-4-12l15-8v17L-4 5Z" fill="#103c9e"/>
        <path d="M-18-11l4-4 5 8" stroke="white" stroke-width="2.2"/>
        <path d="M-3 4v-14l15-8 6 3 6 11v5L8 9Z" fill="#fcffff"/>
        <path d="M-3 4v-14l7 3L8 1v8Z" fill="#d8e2f4"/>
        <path d="M5-7l13-7 4 8-13 7z" fill="#20385b"/><path d="M-1-7l4 2 3 6-7-3Z" fill="#306083"/>
        <path d="M8 1l16-8v8L8 9Z" fill="#91b2d2"/><path d="M10 4l3-1.5m7-3.5l3-1.5" stroke="#ffd057" stroke-width="2.2"/>
      </g>
    </defs>
    <rect width="550" height="202" fill="#edf4fd"/>
    <rect width="550" height="202" fill="url(#iso-ground)"/>
    <path d="M-10 25L344 202M174 228L570 30M87-7L514 207M-12 190L385-8" stroke="white" opacity=".85" stroke-width="16"/>
    <path d="M-20 51L300 211M204 213L593 18M80 0L488 204M-10 181L360-4" stroke="#b3c8df" stroke-width="1"/>
    <path d="M-9 161l67-33 46 23-66 33zM438 40l40-20 92 46-40 20z" fill="#d6ede6"/>
    <path d="${inbound} ${road}" stroke="white" stroke-width="23" stroke-linejoin="round"/>
    <path class="lane branch-lane" d="${inbound}"/>
    <path class="lane client-lane" d="${road}"/>
    <path d="M158 115L265 169Q278 176 292 169L399 115" stroke-width="8" stroke-linecap="round" stroke-dasharray=".1 300 .1" stroke="#275af0"/>
    <use href="#map-tree" x="503" y="70"/><use href="#map-tree" x="519" y="79"/>
    <use href="#map-tree" x="192" y="55"/><use href="#map-tree" x="177" y="62"/>
    ${building(284, 93, 56, 44, 32, 'branch')}
    ${building(111, 134, 78, 55, 43, 'hub')}
    ${building(453, 134, 62, 47, 42, 'shop')}
    <g class="route-stock"><use href="#parcel" x="55" y="124"/><use href="#parcel" x="72" y="133"/><use href="#parcel" x="72" y="123"/></g>
    <g class="route-delivery"><use href="#parcel" x="397" y="135"/><use href="#parcel" x="415" y="143"/></g>
    <use href="#map-tree" x="31" y="146"/><use href="#map-tree" x="18" y="155"/>
    <use href="#map-tree" x="505" y="138"/><use href="#map-tree" x="521" y="128"/>
    <g class="delivery-truck"><use href="#map-truck" transform="translate(213 142) scale(1.2)"/></g>
  </svg>
  <span class="map-tag tag-main">${t('Склад А', 'Hub A')} <b data-stat="a">8</b></span>
  <span class="map-tag tag-source"><span data-source>${t('Склад Б', 'Hub B')}</span> <b data-stat="b">6</b></span>
  <span class="map-tag tag-client">${t('Клиент', 'Client')} <b data-stat="sent">0</b></span>
  </div>`
}

const icons = {
  expand: 'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5',
  close: 'M5 5l14 14M19 5 5 19',
  reset: 'M3 4v6h6M3 10a9 9 0 1 1 1.2 7',
  minus: 'M5 12h14',
  plus: 'M5 12h14M12 5v14',
  tick: 'M4 12l5 5 11-11',
  box: 'M12 2 2 7v10l10 5 10-5V7L12 2ZM2 7l10 5 10-5M12 12v10M7 4.5l10 5v4',
  undo: 'M4 9h11a5 5 0 0 1 0 10h-3M9 4 4 9l5 5',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18',
}
function glyph(name) {
  return `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`
}

export function logistics(t, anchor = 'demo') {
  const label = t('Демо · пример задачи', 'Demo · sample project')
  const iconButton = (action, name, tip) =>
    `<button type="button" data-order="${action}" ${action === 'undo' ? 'hidden' : ''} title="${tip}" aria-label="${tip}">${glyph(name)}</button>`
  const metrics = [
    ['qty', t('Заказано', 'Ordered')],
    ['reserved', t('В резерве', 'Reserved')],
    ['sent', t('Отгружено', 'Shipped')],
  ]
  return `<div class="logistics" id="${anchor}">
    <div class="sim-label"><span class="caption">${glyph('code')}${label}</span>
      <button type="button" class="expand-sim" aria-haspopup="dialog">${glyph('expand')}${t('Развернуть', 'Expand')}</button></div>
    <div class="sim-slot">
      <section class="order-card" data-step="draft" data-supply="transfer" data-sent="false" aria-label="${t('Управление поставкой', 'Order fulfilment')}">
        <div class="order-head"><h2>${glyph('box')}${t('Заказ №1048', 'Order #1048')}</h2>
          <span class="order-status" aria-live="polite">${t('Не хватает 4', 'Short by 4')}</span>
          ${iconButton('undo', 'undo', t('Отменить шаг', 'Undo last step'))}
          ${iconButton('reset', 'reset', t('Начать заново', 'Start over'))}
        </div>
        ${logisticsMap(t)}
        <div class="order-body">
          <div data-edit-order>
            <div class="order-quantity">
              <label for="order-count">${t('Коробок в заказе', 'Boxes ordered')}</label>
              <div class="step-control">
                ${iconButton('less', 'minus', t('Уменьшить количество', 'Decrease quantity'))}
                <input type="number" min="1" max="24" step="1" value="12" inputmode="numeric" id="order-count">
                ${iconButton('more', 'plus', t('Увеличить количество', 'Increase quantity'))}
              </div>
            </div>
            <div class="stock-note" aria-live="polite">${t('На складе А есть 8. Откуда взять ещё 4?', 'Hub A has 8. Where should the other 4 come from?')}</div>
            <div class="sourcing" role="group" aria-label="${t('Откуда взять недостающие коробки', 'Choose a source for the shortfall')}">
              <button type="button" data-order="branch" aria-pressed="true"><b>${t('Со склада Б', 'Transfer from B')}</b><span data-branch-eta>${t('Завтра', 'Tomorrow')}</span>${glyph('tick')}</button>
              <button type="button" data-order="buy" aria-pressed="false"><b>${t('У поставщика', 'Purchase')}</b><span>${t('Через 3 дня', 'In 3 days')}</span>${glyph('tick')}</button>
            </div>
          </div>
          <div class="order-progress" hidden>
            <div class="order-numbers">${metrics.map(([key, title]) => `<div>${title}<b data-stat="${key}"></b></div>`).join('')}</div>
            <h3 tabindex="-1"></h3>
            <p aria-live="polite"></p>
          </div>
          <div class="order-commands">
            <button type="button" class="btn" data-order="next">${t('Подтвердить заказ', 'Confirm order')}</button>
            <button type="button" data-order="partial" class="btn pale" hidden></button>
          </div>
          <noscript>${t('Для заказа на 12 коробок на основном складе есть 8. Остальные 4 можно переместить со второго склада или закупить у поставщика. CRM показывает менеджеру срок отгрузки, а ERP ведёт резерв и закупки.', 'The main warehouse can cover 8 of 12 boxes. The other 4 can be transferred or purchased. The CRM shows a shipping date while the ERP handles inventory and procurement.')}</noscript>
        </div>
      </section>
    </div>
    <dialog class="sim-window" aria-label="${t('Обработка оптового заказа', 'Wholesale order processing')}">
      <div class="sim-head"><span class="caption">${glyph('code')}${label}</span>
      <button type="button" class="collapse-sim" autofocus>${t('Свернуть', 'Collapse')}${glyph('close')}</button></div>
      <div class="sim-layout">
        <div class="sim-active"></div>
        <aside class="sim-detail">
          <div class="sim-switch"><button type="button" aria-pressed="true" data-pane="log">${t('Журнал операций', 'Activity log')}</button><button type="button" aria-pressed="false" data-pane="plan">${t('План разработки', 'Build plan')}</button></div>
          <div data-view="log">
            <div class="inventory"></div><div class="order-insight"></div><ol class="activity-list" tabindex="0" aria-label="${t('События заказа', 'Order events')}" aria-live="polite"></ol>
          </div>
          <div data-view="plan" hidden>
            <div id="order-plan"></div>
            <button type="button" class="text-link" data-copy="order-plan">${t('Скопировать план', 'Copy plan')}</button>
          </div>
          <a href="#project" class="btn pale" data-sim-brief>${t('Обсудить похожий проект', 'Discuss a similar project')}</a>
        </aside>
      </div>
    </dialog>
  </div>`
}
