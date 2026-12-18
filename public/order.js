// Only user choices are persisted. Replaying a valid prefix reproduces all
// figures, delivery stages and localised entries without storing rendered HTML.
export function calculate(qty, source, actions = []) {
  const needed = Math.max(0, qty - 8)
  const buy = needed > 0 && (needed > 6 || source === 'buy')
  const wait = buy ? 3 : needed ? 1 : 0
  const state = {
    qty,
    needed,
    buy,
    wait,
    a: 8,
    b: 6,
    reserved: 0,
    incoming: 0,
    sent: 0,
    day: 0,
    step: 'draft',
    actions: [],
  }
  for (const action of actions) {
    if (action === 'reserve' && state.step === 'draft') {
      state.reserved = qty - needed
      state.a -= state.reserved
      state.incoming = needed
      if (!buy) state.b -= needed
      state.step = !needed ? 'ready' : buy ? 'approval' : 'inbound'
    } else if (action === 'approve' && state.step === 'approval') {
      state.step = 'inbound'
    } else if (action === 'partial' && state.incoming && state.reserved) {
      state.sent += state.reserved
      state.reserved = 0
    } else if (action === 'receive' && state.step === 'inbound') {
      state.reserved += state.incoming
      state.incoming = 0
      state.day = wait
      state.step = 'ready'
    } else if (action === 'ship' && state.step === 'ready') {
      state.sent += state.reserved
      state.reserved = 0
      state.step = 'done'
    } else break
    state.actions.push(action)
  }
  return state
}

export function initOrder(t, track, restored, onBrief) {
  const root = document.querySelector('.logistics')
  const find = (s) => root.querySelector(s)
  const card = find('.order-card'),
    modal = find('.sim-window')
  const count = find('#order-count')
  const cmd = (name) => find('[data-order="' + name + '"]')
  const progress = find('.order-progress')
  let qty = Number.isInteger(restored?.qty) && restored.qty >= 1 && restored.qty <= 24 ? restored.qty : 12
  let source = restored?.source === 'buy' ? 'buy' : 'branch'
  let actions = Array.isArray(restored?.actions) ? restored.actions : []
  let started = false,
    state
  let returnTo
  function start() {
    if (!started) {
      track('demo_start', 'business')
      started = true
    }
  }
  const box = (n) =>
    t(
      n +
        ' ' +
        (n % 100 >= 11 && n % 100 <= 14
          ? 'коробок'
          : n % 10 === 1
            ? 'коробка'
            : n % 10 >= 2 && n % 10 <= 4
              ? 'коробки'
              : 'коробок'),
      n + (n === 1 ? ' box' : ' boxes'),
    )
  const when = (day) =>
    [t('Сегодня', 'Today'), t('Завтра', 'Tomorrow'), '', t('Через 3 дня', 'In 3 days')][day]
  const btn = (name, label) => {
    cmd(name).textContent = label
  }
  function side(s) {
    const { qty, needed, a, b, incoming, buy, wait, step } = s
    const partial = actions.includes('partial')
    const events = {
      reserve: ['ERP', t('Резерв на складе А', 'Reserved at A') + ' · ' + (qty - needed)],
      approve: [t('Закупки', 'Purchasing'), t('Закупка согласована', 'Purchase approved') + ' · ' + needed],
      partial: ['ERP', t('Первая партия отгружена', 'First batch shipped') + ' · ' + (qty - needed)],
      receive: ['ERP', t('Приёмка и резерв', 'Received and reserved') + ' · ' + needed],
      ship: ['ERP', t('Отгрузка со склада А', 'Dispatched from A') + ' · ' + (partial ? needed : qty)],
    }
    const log = [
      ['CRM', t('Получен заказ', 'Order received') + ' · ' + box(qty)],
      [
        'ERP',
        needed
          ? t('Дефицит на складе А', 'Shortfall at A') + ' · ' + needed
          : t('Заказ есть на складе А', 'In stock at A'),
      ],
    ]
    for (const action of actions) {
      log.push(events[action])
      if (action === 'reserve') {
        if (needed)
          log.push(
            buy
              ? [
                  t('Закупки', 'Purchasing'),
                  t('Создана заявка на закупку', 'Purchase request created') + ' · ' + needed,
                ]
              : ['ERP', t('Перемещение со склада Б', 'Transfer from B') + ' · ' + needed],
          )
        log.push(['CRM', t('План отгрузки', 'Dispatch estimate') + ' · ' + when(wait).toLowerCase()])
      }
      if (action === 'partial') log.push(['CRM', t('Осталось отгрузить', 'Still to ship') + ' · ' + needed])
      if (action === 'ship') log.push(['CRM', t('Заказ выполнен', 'Order fulfilled') + ' · ' + box(qty)])
    }
    find('.activity-list').scrollTop = 0
    find('.activity-list').innerHTML = log
      .slice()
      .reverse()
      .map(([team, text]) => `<li><b>${team}</b><span>${text}</span></li>`)
      .join('')
    const inventory = [
      [t('Склад А', 'Hub A'), a],
      [t('Склад Б', 'Hub B'), b],
      [t('Ожидается', 'Inbound'), incoming],
    ]
    find('.inventory').innerHTML =
      `<h3>${t('Свободные остатки', 'Available stock')}</h3><div>${inventory.map(([key, value]) => `<span>${key}<b>${value}</b></span>`).join('')}</div>`
    const [prompt, help] = {
      draft: [
        t('План отгрузки', 'Shipping plan'),
        needed
          ? buy
            ? t(
                'Закупка сохранит запас склада Б. Весь заказ будет готов через 3 дня после согласования.',
                'Purchasing leaves hub B’s stock intact. The full order will be ready three days after approval.',
              )
            : t(
                'Перемещение займёт один день. На складе Б останется ' + (b - needed) + ' из 6.',
                'A transfer takes one day. Hub B will retain ' + (b - needed) + ' of 6 boxes.',
              )
          : t(
              'Запаса хватает для отгрузки сегодня. Закупка не потребуется.',
              'The order can ship today without a purchase request.',
            ),
      ],
      approval: [
        t('Решение отдела закупок', 'Purchasing decision'),
        t('Срок отгрузки зависит от одобрения заявки.', 'The dispatch date depends on approval.'),
      ],
      inbound: [
        t('Ожидаем пополнение', 'Awaiting stock'),
        t(
          'После приёмки остаток поставки автоматически попадёт в резерв.',
          'The incoming boxes will be reserved automatically on receipt.',
        ),
      ],
      ready: [
        t('Сборка завершена', 'Picking complete'),
        t(
          'После отгрузки менеджер увидит новый статус в CRM.',
          'Dispatch will update the sales team’s CRM automatically.',
        ),
      ],
      done: [
        t('Заказ закрыт', 'Order closed'),
        t(
          'План разработки учитывает выбранный вами маршрут.',
          'The build plan reflects your fulfilment decisions.',
        ),
      ],
    }[step]
    find('.order-insight').innerHTML = '<strong>' + prompt + '</strong><p>' + help + '</p>'
    const example = needed
      ? t(
          'На складе А есть 8 из ' +
            qty +
            '. ' +
            (buy ? 'Закупить' : 'Переместить со склада Б') +
            ' нужно ровно ' +
            needed +
            '.',
          'For ' +
            qty +
            ' boxes with 8 in hub A, ' +
            (buy ? 'purchase ' : 'transfer from B exactly ') +
            needed +
            '.',
        )
      : t(
          'Из 8 коробок на складе А останется ' + (8 - qty) + '.',
          'Hub A should have ' + (8 - qty) + ' of 8 boxes left.',
        )
    const plan = [
      [
        t('Задача', 'Goal'),
        t(
          'Связать продажи, склад и отгрузку в CRM и ERP.',
          'Connect sales, inventory and dispatch across CRM and ERP.',
        ),
      ],
      [
        t('Что автоматизировать', 'Workflow'),
        [
          t(
            'Проверка остатков, резерв и передача статуса менеджеру.',
            'Stock checks, reservations and sales updates.',
          ),
          needed
            ? buy
              ? t(
                  'Заявка на недостающий товар, согласование закупки и приёмка.',
                  'Raise a purchase request for the shortage, approve it and receive goods.',
                )
              : t(
                  'Создание перемещения между складами и приёмка.',
                  'Create and receive transfers between warehouses.',
                )
            : '',
          partial
            ? t(
                'Отгрузка частями с учётом остатка по заказу.',
                'Support split shipments and track outstanding quantities.',
              )
            : '',
        ]
          .filter(Boolean)
          .join(' '),
      ],
      [
        t('Что уточнить', 'Questions'),
        [
          needed && buy
            ? t('Кто утверждает закупку?', 'Who approves purchases?')
            : t('Сколько времени держать резерв?', 'When should reservations expire?'),
          partial
            ? t('Кто оплачивает повторную доставку?', 'Who pays for the second delivery?')
            : t('Когда подтверждать срок клиенту?', 'When should the customer receive a shipping date?'),
        ].join(' '),
      ],
      [
        t('Приёмка', 'Acceptance test'),
        example +
          ' ' +
          t(
            'При повторной обработке заказа товар не списывается дважды.',
            'Reprocessing a completed order must not deduct stock twice.',
          ),
      ],
    ]
    find('#order-plan').innerHTML = plan.map(([h, p]) => `<h3>${h}</h3><p>${p}</p>`).join('')
  }

  function render() {
    const s = (state = calculate(qty, source, actions))
    actions = s.actions
    const { step, needed, buy, wait, incoming, reserved, sent } = s
    const draft = step === 'draft'
    card.dataset.step = step
    card.dataset.supply = needed ? (buy ? 'purchase' : 'transfer') : 'local'
    card.dataset.sent = String(sent > 0)
    count.value = String(qty)
    cmd('less').disabled = qty === 1
    cmd('more').disabled = qty === 24
    cmd('undo').hidden = draft
    cmd('reset').disabled = draft && qty === 12 && source === 'branch'
    find('[data-edit-order]').hidden = !draft
    progress.hidden = draft
    const status = {
      draft: needed ? t('Не хватает ', 'Short by ') + needed : t('В наличии', 'In stock'),
      approval: t('Закупка', 'Approval'),
      inbound: t('В пути', 'In transit'),
      ready: t('К отгрузке', 'Ready to ship'),
      done: t('Выполнен', 'Complete'),
    }
    find('.order-status').textContent = status[step]
    for (const el of root.querySelectorAll('[data-stat]')) {
      const key = el.dataset.stat
      el.textContent = key === 'b' && buy ? (draft ? needed : incoming) : s[key]
    }
    find('[data-source]').textContent = buy ? t('Поставка', 'Inbound') : t('Склад Б', 'Hub B')
    find('.stock-note').textContent = needed
      ? t('На складе А есть 8. Откуда взять ещё ', 'Hub A has 8. Where should the other ') +
        needed +
        t('?', ' come from?')
      : t('Весь заказ можно отгрузить сегодня со склада А.', 'Hub A can ship the entire order today.')
    find('.sourcing').hidden = !needed
    cmd('branch').disabled = needed > 6
    find('[data-branch-eta]').textContent =
      needed > 6 ? t('Доступно только 6', 'Only 6 available') : when(1)
    for (const name of ['buy', 'branch'])
      cmd(name).setAttribute('aria-pressed', String(name === (buy ? 'buy' : 'branch')))
    const next = {
      draft: 'reserve',
      approval: 'approve',
      inbound: 'receive',
      ready: 'ship',
      done: 'brief',
    }[step]
    cmd('next').dataset.next = next
    btn(
      'next',
      {
        draft: t('Подтвердить заказ', 'Confirm order'),
        approval: t('Согласовать закупку', 'Approve purchase'),
        inbound: t('Принять поставку', 'Receive goods'),
        ready: t('Отгрузить клиенту', 'Ship to customer'),
        done: t('Открыть план разработки', 'View build plan'),
      }[step],
    )
    cmd('partial').hidden = !(incoming && reserved)
    btn('partial', t('Отгрузить ', 'Ship ') + reserved + t(' сейчас', ' now'))
    if (!draft) {
      const title = {
        approval: t('Закупка на согласовании', 'Purchase awaiting approval'),
        inbound: buy
          ? t('Закупка согласована', 'Purchase in transit')
          : t('Перемещение со склада Б', 'Transfer from hub B'),
        ready: t('Заказ готов к отгрузке', 'Ready for dispatch'),
        done: t('Заказ выполнен', 'Order fulfilled'),
      }
      const message = {
        approval:
          t('В заявке на закупку — ', 'Purchase request for ') +
          box(needed) +
          t('. Поставка через 3 дня после согласования.', '. Allow 3 days from approval.'),
        inbound:
          t('Ожидаем на складе А ', 'Due at hub A ') +
          when(wait).toLowerCase() +
          ' · ' +
          box(incoming) +
          '.',
        ready:
          t('В резерве на складе А — ', 'Reserved at hub A · ') +
          box(reserved) +
          '. ' +
          t('Отгрузка — ', 'Dispatch · ') +
          when(s.day).toLowerCase() +
          '.',
        done:
          t('Клиент получил весь заказ ', 'All goods were shipped ') +
          (actions.includes('partial')
            ? t('двумя партиями', 'in two batches')
            : t('одной партией', 'in one batch')) +
          '. ' +
          t('Статус в CRM обновлён.', 'CRM status updated.'),
      }
      progress.querySelector('h3').textContent = title[step]
      progress.querySelector('p').textContent = message[step]
    }
    side(s)
  }
  function pane(id) {
    for (const el of root.querySelectorAll('[data-pane]'))
      el.setAttribute('aria-pressed', String(el.dataset.pane === id))
    for (const el of root.querySelectorAll('[data-view]')) el.hidden = el.dataset.view !== id
  }
  function expand(trigger, view = 'log') {
    start()
    if (!modal.open) {
      returnTo = trigger
      find('.sim-active').append(card)
      modal.showModal()
      modal.scrollTop = 0
    }
    pane(view)
    if (view === 'plan') {
      find('[data-pane="plan"]').focus()
      find('.sim-switch').scrollIntoView({ block: 'nearest' })
    }
  }
  function collapse(focus = true) {
    if (modal.open) modal.close()
    find('.sim-slot').append(card)
    if (focus) returnTo?.focus({ preventScroll: true })
  }
  modal.oncancel = (e) => {
    e.preventDefault()
    collapse()
  }
  modal.onclick = (e) => {
    if (e.target === modal) collapse()
  }
  find('.collapse-sim').onclick = () => collapse()
  for (const link of document.querySelectorAll('.expand-sim,[data-launch-order]'))
    link.onclick = (e) => {
      e.preventDefault()
      expand(link)
    }
  for (const tab of root.querySelectorAll('[data-pane]')) tab.onclick = () => pane(tab.dataset.pane)
  find('[data-sim-brief]').onclick = () => {
    collapse(false)
    onBrief()
  }
  function changeQuantity(n) {
    qty = Math.min(24, Math.max(1, Math.round(n)))
    render()
  }
  count.oninput = () => {
    start()
    if (count.validity.valid && count.value) changeQuantity(count.valueAsNumber)
  }
  count.onchange = () => changeQuantity(count.valueAsNumber || qty)
  count.onblur = () => {
    count.value = String(qty)
  }
  card.onclick = (e) => {
    const button = e.target.closest('[data-order]')
    if (!button || button.disabled) return
    start()
    const action = button.dataset.order
    if (action === 'next' && state.step === 'done') return expand(button, 'plan')
    if (action === 'more' || action === 'less') return changeQuantity(qty + (action === 'more' ? 1 : -1))
    if (action === 'buy' || action === 'branch') source = action
    if (action === 'reset' || action === 'undo')
      find('.delivery-truck')
        .getAnimations()
        .forEach((a) => a.cancel())
    if (action === 'reset') {
      qty = 12
      actions = []
      source = 'branch'
    }
    if (action === 'undo') actions.pop()
    const dispatch = action === 'partial' || (action === 'next' && button.dataset.next === 'ship')
    if (action === 'next' || action === 'partial')
      actions.push(action === 'partial' ? 'partial' : button.dataset.next)
    render()
    if (dispatch && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const truck = find('.delivery-truck')
      truck.getAnimations().forEach((animation) => animation.cancel())
      truck.animate(
        [
          { transform: 'translate(-40px, -20px)' },
          { transform: 'translate(60px, 29px)', offset: 0.46 },
          { transform: 'translate(78px, 29px)', offset: 0.56 },
          { transform: 'translate(167px, -16px)' },
        ],
        { duration: 1050, easing: 'ease-in-out' },
      )
    }
    if (modal.open && action !== 'buy' && action !== 'branch') pane('log')
    if (button.hidden || button.disabled || action === 'reset' || action === 'undo') {
      if (state.step === 'draft') count.focus({ preventScroll: true })
      else cmd('next').focus({ preventScroll: true })
    }
  }
  render()
  return { save: () => ({ qty, source, actions }) }
}
