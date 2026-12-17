export function initDemo(t, track) {
  const by = (id) => document.getElementById(id)
  const group = by('slots')
  let paid = false,
    branches = false,
    started = false,
    step = 'choose',
    slot = 0
  const choices = by('choices'),
    result = by('result'),
    place = by('place'),
    lesson = by('lesson')
  const date = document.createElement('select')
  date.setAttribute('aria-label', t('Дата занятия', 'Lesson date'))
  for (let i = 1; i <= 7; i++) {
    const d = new Date()
    d.setDate(d.getDate() + i)
    const label = d.toLocaleDateString(t('ru-RU', 'en-GB'), {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    })
    date.add(new Option(label[0].toUpperCase() + label.slice(1), String(i)))
  }
  by('day').append(date)
  function start() {
    if (!started) {
      started = true
      track('demo_start')
    }
  }
  const schedule = [
    ['09:00', '11:00', '14:00', '18:00'],
    ['10:00', '12:00', '16:00', '19:00'],
    ['08:00', '10:00', '13:00', '17:00'],
    ['09:30', '12:30', '15:30', '18:30'],
    ['08:30', '10:30', '14:30', '17:30'],
    ['11:30', '13:30', '16:30', '19:30'],
  ]
  function update() {
    const index = lesson.selectedIndex
    const offset = ((index + date.selectedIndex) % 3) + (branches ? place.selectedIndex * 3 : 0)
    const times = schedule[offset]
    by('format').textContent = [
      t('Индивидуально', 'Private'),
      t('В группе', 'Group'),
      t('Детская группа', 'Junior group'),
    ][index]
    by('duration').textContent = [60, 90, 45][index] + t(' минут', ' minutes')
    by('venue').hidden = !branches
    const full = 1 + ((offset + 1) % 3)
    group.replaceChildren(
      ...times.map((time, i) => {
        const b = document.createElement('button')
        b.type = 'button'
        b.textContent = time
        b.setAttribute('aria-pressed', String(slot === i))
        if (i === full) {
          b.disabled = true
          b.title = t('Мест нет', 'Fully booked')
          b.setAttribute('aria-label', time + ' · ' + b.title)
          const taken = document.createElement('small')
          taken.textContent = t('Мест нет', 'Full')
          b.innerHTML = '<s>' + time + '</s>'
          b.append(taken)
        }
        b.onclick = () => {
          start()
          slot = i
          for (const el of group.children) el.setAttribute('aria-pressed', String(b === el))
        }
        return b
      }),
    )
    by('book').textContent = paid
      ? t('Перейти к предоплате', 'Continue to payment')
      : t('Подтвердить запись', 'Confirm booking')
    choices.hidden = step !== 'choose'
    result.hidden = !choices.hidden
    if (step === 'choose') return
    const label =
      step === 'success'
        ? t('Запись подтверждена', 'Booking confirmed')
        : step === 'failed'
          ? t('Оплата не прошла', 'Payment failed')
          : t('Демо предоплаты', 'Try a payment')
    const summary = [lesson.value, branches ? place.value : '', date.selectedOptions[0].text, times[slot]]
      .filter(Boolean)
      .join(' · ')
    result.innerHTML = '<h3 tabindex="-1">' + label + '</h3><p></p>'
    result.querySelector('p').textContent = summary
    function option(label, next, primary = false) {
      const b = document.createElement('button')
      b.className = primary ? 'btn' : 'btn pale'
      b.textContent = label
      b.onclick = () => {
        if (step === 'success') {
          lesson.selectedIndex = date.selectedIndex = place.selectedIndex = 0
          slot = 0
        }
        change(next)
      }
      result.append(b)
    }
    if (step === 'success') option(t('Начать заново', 'Start over'), 'choose', true)
    if (step === 'payment') {
      option(t('Успешная оплата', 'Simulate success'), 'success', true)
      option(t('Отказ платежа', 'Simulate failure'), 'failed')
      option(t('Назад', 'Back'), 'choose')
    }
    if (step === 'failed') {
      option(t('Повторить оплату', 'Retry payment'), 'payment', true)
      option(t('Изменить время', 'Change time'), 'choose')
    }
  }
  function change(next) {
    step = next
    update()
    ;(step === 'choose' ? lesson : result.querySelector('h3')).focus({ preventScroll: true })
  }
  function plan() {
    by('include').textContent = [
      t(
        'Расписание, проверка свободных мест, создание и подтверждение записи.',
        'Class schedule, availability checks, reservation and confirmation.',
      ),
      paid
        ? t(
            'Платёжная интеграция, резерв места, статус оплаты, обработка отказов и возвраты.',
            'Payment integration, temporary holds, payment status, failure handling and refunds.',
          )
        : '',
      branches
        ? t(
            'Выбор филиала. У каждого своё расписание и учёт мест. Администратор управляет только своим филиалом.',
            'Location picker and separate schedules and capacity. Admins manage their own location only.',
          )
        : '',
    ]
      .filter(Boolean)
      .join(' ')
    by('later').textContent = [
      t('Абонементы и лист ожидания.', 'Memberships and a waiting list.'),
      paid ? '' : t('Приём оплаты онлайн.', 'Online payments.'),
      branches ? '' : t('Поддержка нескольких филиалов.', 'Multiple locations.'),
    ]
      .filter(Boolean)
      .join(' ')
    by('clarify').textContent = [
      t('Кто обновляет расписание?', 'Who updates the timetable?'),
      paid ? t('Когда возвращать деньги при отмене?', 'When should we refund a cancelled booking?') : '',
      branches
        ? t('Можно ли перенести запись в другой филиал?', 'Can a booking move between locations?')
        : '',
    ]
      .filter(Boolean)
      .join(' ')
  }
  function switches() {
    for (const el of document.querySelectorAll('[data-toggle]'))
      el.checked = el.dataset.toggle === 'payment' ? paid : branches
  }
  for (const el of document.querySelectorAll('[data-toggle]'))
    el.onchange = () => {
      start()
      if (el.dataset.toggle === 'payment') paid = el.checked
      else {
        branches = el.checked
        slot = 0
      }
      switches()
      step = 'choose'
      plan()
      update()
    }
  for (const input of [lesson, date, place])
    input.onchange = () => {
      start()
      slot = 0
      update()
    }
  by('book').onclick = () => {
    start()
    change(paid ? 'payment' : 'success')
  }
  by('demo').addEventListener('click', start, { once: true })
  document.querySelectorAll('[data-play]').forEach(
    (link) =>
      (link.onclick = () => {
        start()
        requestAnimationFrame(() => {
          ;(step === 'choose' ? lesson : result.querySelector('h3')).focus({ preventScroll: true })
        })
      }),
  )
  function restore(state) {
    if (state) {
      ;({ paid, branches, slot, step } = state)
      lesson.selectedIndex = state.lesson
      date.selectedIndex = state.date
      place.selectedIndex = state.place
    }
    switches()
    plan()
    update()
  }
  restore()
  return {
    restore,
    save: () => ({
      paid,
      branches,
      slot,
      step,
      lesson: lesson.selectedIndex,
      date: date.selectedIndex,
      place: place.selectedIndex,
    }),
  }
}
