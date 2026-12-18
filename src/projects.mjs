import { esc, icon } from './ui.mjs'

// A product walkthrough can be published without claiming a business outcome.
// Keep measured case studies and their approval gate in config.mjs.
export function projectList(lang) {
  const t = (ru, en) => (lang === 'ru' ? ru : en)
  return {
    cash: {
      name: 'Cash Flow',
      service: 'web',
      type: t('Мини-приложение и бот в Telegram', 'Telegram Mini App and bot'),
      summary: t(
        'Личный бюджет в Telegram. Расходы и доходы можно записать голосом, текстом или вручную.',
        'A personal budget in Telegram. Log expenses and income by voice, by text or with a quick manual entry.',
      ),
      lead: t(
        'Разработали бота и мини-приложение для личного бюджета. Покупку можно записать в чате по пути из магазина, а дома посмотреть, на что ушли деньги за месяц.',
        'We built a Telegram bot and Mini App for personal budgeting. Record a purchase in chat on your way home, then open the app to see where the month’s money went.',
      ),
      action: t('Обсудить мини-приложение', 'Discuss a Mini App'),
      note: t('На экранах показаны вымышленные операции.', 'All transactions shown are sample data.'),
      screens: [
        {
          src: '/cash-main-' + lang + '.webp',
          alt: t(
            'Обзор Cash Flow с графиком расходов за месяц и кнопками ввода',
            'Cash Flow monthly spending overview with voice, text and manual entry options',
          ),
        },
        {
          src: '/cash-chart-' + lang + '.webp',
          alt: t(
            'Аналитика Cash Flow с расходами по дням и категориям',
            'Cash Flow charts showing daily spending and a breakdown by category',
          ),
        },
      ],
      story: t('От сообщения до отчёта', 'From message to report'),
      steps: [
        [
          t('Ввод в чате', 'Capture a transaction'),
          t(
            'Пользователь может сказать «Потратил 500 рублей на такси». Бот подготовит черновик с суммой и категорией. Перед сохранением запись можно проверить и исправить.',
            'Say “I spent twelve dollars on a taxi” and the bot prepares a draft with an amount and category. You can review and correct the entry before saving it.',
          ),
        ],
        [
          t('Общая история', 'One transaction history'),
          t(
            'Бот и мини-приложение работают с одной базой. Если записать поездку в чате, она появится в истории приложения. Повторно вводить сумму не придётся.',
            'The bot and the app share a transaction history. A ride recorded in chat appears in the app without anyone having to enter the amount twice.',
          ),
        ],
        [
          t('Проверка расходов', 'Trace a spending spike'),
          t(
            'На графике можно выбрать день и открыть его операции. Диаграмма рядом показывает долю каждой категории. Для разных валют отчёты строятся отдельно.',
            'Pick a day on the chart to see the transactions behind a spike. A second chart breaks spending down by category. Each currency has its own report.',
          ),
        ],
      ],
    },
    swell: {
      name: 'Swell & Soul',
      service: 'sites',
      type: t('Сайт серф-кэмпов', 'Surf camp website'),
      summary: t(
        'Сайт серф-кэмпов с календарём сезона и подбором программы по уровню катания.',
        'A surf camp website with a season calendar and trip recommendations based on surfing experience.',
      ),
      lead: t(
        'Разработали сайт, где можно подобрать поездку по опыту катания или свободным датам. Из программы гость переходит к заявке с уже выбранным кэмпом.',
        'We built a site where surfers can start with their skill level or their travel dates. Once they choose a camp, the enquiry form carries that choice forward.',
      ),
      action: t('Обсудить похожий сайт', 'Discuss a similar website'),
      note: t('Экраны сайта Swell & Soul.', 'Screens from the original Russian-language website.'),
      screens: [
        {
          src: '/swell-home.webp',
          alt: t(
            'Главная Swell & Soul с переходами к программам и календарю сезона',
            'Swell & Soul home page with links to camps and the season calendar',
          ),
        },
        {
          src: '/swell-camps.webp',
          alt: t(
            'Подбор направлений для тех, кто впервые встаёт на доску',
            'Trip recommendations for first-time surfers',
          ),
        },
        {
          src: '/swell-season.webp',
          alt: t(
            'Календарь с подтверждёнными датами и поездками по запросу',
            'Season calendar with confirmed dates and trips available on request',
          ),
        },
        {
          src: '/swell-program.webp',
          alt: t(
            'Карточка программы «Ломбок и Гили» с маршрутом по дням',
            'Lombok and Gili camp details with a daily itinerary',
          ),
        },
      ],
      story: t('Как гость выбирает кэмп', 'How visitors choose a camp'),
      steps: [
        [
          t('По уровню катания', 'Start with experience'),
          t(
            'Новичок отмечает, что ни разу не стоял на доске. Подбор показывает, где можно начать с нуля, а для каких поездок уже нужно уметь кататься по зелёным волнам.',
            'A first-time surfer can see which camps welcome complete beginners and which require experience riding unbroken waves.',
          ),
          1,
        ],
        [
          t('По датам отпуска', 'Start with travel dates'),
          t(
            'В календаре сплошная полоса обозначает подтверждённые даты, полосатая — поездки по запросу. Нажатие на полосу открывает программу, требования к уровню и список того, что входит в стоимость.',
            'Solid bars show confirmed dates. Striped bars mark trips with flexible dates. Selecting a bar opens the itinerary, skill requirements and a list of what’s included.',
          ),
          2,
        ],
        [
          t('От программы к заявке', 'From trip to enquiry'),
          t(
            'При переходе из программы в форме уже указано направление. Если изменить уровень катания и программа перестанет подходить, рядом с выбором появится подсказка.',
            'The enquiry form remembers the selected destination. If the visitor changes their skill level, a note flags any mismatch with the trip requirements.',
          ),
          3,
        ],
      ],
    },
  }
}

function screen(project, index, { interactive = false, lazy = true, zoom } = {}) {
  const { src, alt } = project.screens[index]
  const phone = project.service === 'web'
  const picture = `<img src="${src}" alt="${esc(alt)}" width="${phone ? 780 : 1804}" height="${phone ? 1688 : 1158}" loading="${lazy ? 'lazy' : 'eager'}" decoding="async">`
  const cls = phone ? 'phone-frame' : 'browser-frame'
  if (!interactive) return `<span class="${cls}">${picture}</span>`
  return `<a class="${cls}" href="${src}" data-enlarge aria-label="${zoom} · ${esc(alt)}">${picture}<span class="zoom">${icon('zoom')}</span></a>`
}

function preview(project, options) {
  const phone = project.service === 'web'
  return `<div class="project-visual ${phone ? 'phones' : 'desktop'}">${screen(project, 0, options)}${phone ? screen(project, 1, options) : ''}</div>`
}

export function workSection(projects, path, t) {
  return `<section id="projects" class="section">
    <div class="line"><h2>${t('Примеры работ', 'Selected work')}</h2>
    <a href="${path('home')}#booking" class="text-link">${icon('play')}${t('Демо записи на занятие', 'Booking demo')}</a></div>
    <div class="work-grid">${Object.entries(projects)
      .map(
        ([id, project]) =>
          `<a class="work-link" href="${path(id)}">${preview(project)}
        <div class="work-title"><h3>${esc(project.name)}</h3><span>${t('О проекте', 'View project')}</span></div>
        <p>${project.summary}</p>
      </a>`,
      )
      .join('')}</div>
  </section>`
}

export function projectPage(project, t, button, path, serviceName) {
  const zoom = t('Увеличить экран', 'Enlarge screen')
  const options = { interactive: true, zoom }
  return `<article class="work-page">
    <div class="work-hero">
      <div class="work-copy"><p class="caption">${icon('layers')}${project.type}</p>
        <h1>${esc(project.name)}</h1><p>${project.lead}</p>${button(project.action)}
      </div>
      <figure>${preview(project, { ...options, lazy: false })}<figcaption>${project.note}</figcaption></figure>
    </div>
    <section class="section"><h2>${project.story}</h2>
      <div class="work-steps">${project.steps
        .map(
          ([title, text, index]) =>
            `<div><h3>${title}</h3><p>${text}</p>${index ? screen(project, index, options) : ''}</div>`,
        )
        .join('')}
      </div>
      <div class="work-links"><a href="${path(project.service)}" class="text-link" data-task="${project.service}">${serviceName}</a>
      <a href="${path('home')}#projects" class="text-link">${t('Все примеры работ', 'All projects')}</a></div>
    </section>
  </article>
  <dialog id="screen-viewer" aria-label="${esc(project.name)}">
    <div class="viewer-actions"><a href="${project.screens[0].src}" target="_blank" rel="noopener">${t('Открыть оригинал', 'Open full size')}</a><button type="button" autofocus>${t('Закрыть', 'Close')}${icon('plus')}</button></div>
    <div class="viewer-image"></div>
  </dialog>`
}
