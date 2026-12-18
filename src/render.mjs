import { projectList, workSection, projectPage } from './projects.mjs'
import { serviceCopy } from './services.mjs'
import { articles } from './guides.mjs'
import { pathFor, services, guides } from './routes.mjs'
import { logistics } from './logistics.mjs'
import { esc, icon, proposal, projectForm } from './ui.mjs'

export function render(config, lang, id) {
  const t = (ru, en) => (lang === 'ru' ? ru : en)

  const path = (key, l = lang) => pathFor(l, key)
  const absolute = (key, l) => config.origin + path(key, l)
  const title = t('Обсудить проект', 'Discuss your project')
  const names = {
    mvp: t('Разработка MVP', 'MVP development'),
    sites: t('Сайты и интернет-магазины', 'Websites and ecommerce'),
    web: t('Веб-сервисы', 'Web applications'),
    mobile: t('Мобильные приложения', 'Mobile apps'),
    business: t('Бизнес-анализ, CRM и ERP', 'Business analysis, CRM and ERP'),
    automation: t('Автоматизация процессов', 'Workflow automation'),
    audit: t('Доработка и аудит', 'Software modernisation'),
    other: t('Другая задача', 'Something else'),
  }
  const projects = projectList(lang)
  const project = projects[id]
  const labels = {
    cash: esc(projects.cash.name),
    swell: esc(projects.swell.name),
    ...names,
    home: t('Главная', 'Home'),
    services: t('Услуги', 'Services'),
    pricing: t('Стоимость', 'Pricing'),
    examples: t('Примеры', 'Examples'),
    guides: t('Материалы', 'Guides'),
    contact: t('Контакты', 'Contact'),
    missing: t('Страница не найдена', 'Page not found'),
  }
  const guide = articles[lang][id]
  const service = serviceCopy[lang][id]
  const variant = id === 'mvp' && config.variant === 'B'
  const h1 =
    {
      home: t(
        'Разрабатываем сайты, приложения и сложные IT-системы',
        'Custom websites, apps and business software',
      ),
      services: t('Услуги разработки', 'Software development services'),
      pricing: t('Как формируется стоимость разработки', 'What drives software development costs?'),
      contact: t('Контакты', 'Contact the studio'),
      guides: t('Руководства для заказчиков', 'Planning a software project'),
      missing: labels.missing,
    }[id] ||
    project?.name ||
    guide?.title ||
    (variant ? service.alt[0] : service.title)
  const description =
    {
      home: t(
        'Работаем с компаниями и частными заказчиками. Приходите с идеей, готовым заданием или продуктом, который пора доработать.',
        'We help companies and independent founders launch new products and improve existing ones. Bring an idea, a detailed brief or a codebase.',
      ),
      services: t(
        'Запускаем сайты и приложения, развиваем действующие продукты. Для компаний анализируем бизнес-процессы, разрабатываем CRM и ERP и интегрируем их с другими системами.',
        'We build websites and apps and improve existing products. For businesses, we analyse workflows, develop CRM and ERP systems and connect them to the tools teams already use.',
      ),
      pricing: t(
        'На примере онлайн-записи разберём, как одна функция меняет объём разработки и что нужно знать до оценки.',
        'Compare two booking flows to see how one feature changes the work and what to prepare for an estimate.',
      ),
      guides: t(
        'Как описать идею без технического задания, выбрать платформу и подготовить проект к смене команды.',
        'Write your first brief, choose between web and mobile and prepare for a change of development partners.',
      ),
      contact: t(
        'Расскажите, что хотите запустить или изменить. Для начала хватит описания задачи и одного способа связи.',
        'Tell us what you want to build or change. A short description and one way to reach you are enough.',
      ),
      missing: t(
        'Проверьте адрес или вернитесь на главную.',
        'Check the address or return to the home page.',
      ),
    }[id] ||
    project?.summary ||
    guide?.summary ||
    service?.lead
  const is404 = id === 'missing'
  const self = is404 ? 'home' : id
  const button = (label = title, kind = '') =>
    `<a href="#project" class="btn ${kind}" data-discuss>${label}</a>`
  const logo = `<a class="logo" href="${path('home')}"><img width="40" height="34" src="/mark.svg" alt="">${esc(config.name)}</a>`
  const caseFields = ['title', 'task', 'constraints', 'role', 'demo', 'result', 'measurement']
  const approved = config.cases.filter(
    (c) =>
      c.publicationApproved === true &&
      ['ru', 'en'].every((l) => caseFields.every((k) => c[l]?.[k]?.trim())),
  )
  const caseContent = approved.length
    ? `<section id="cases" class="section"><h2>${t('Кейсы', 'Case studies')}</h2>${approved
        .map((c) => {
          const item = c[lang]
          const heads = t(
            ['Задача', 'Ограничения', 'Роль студии', 'Как работает', 'Результат', 'Как измеряли'],
            ['Task', 'Constraints', 'Our role', 'How it works', 'Outcome', 'Measurement'],
          )
          return `<article class="case"><h3>${esc(item.title)}</h3>${caseFields
            .slice(1)
            .map((k, i) => `<p><strong>${heads[i]}</strong> · ${esc(item[k])}</p>`)
            .join('')}</article>`
        })
        .join('')}</section>`
    : ''
  const nav = ['services', 'examples', 'pricing', 'guides', 'contact']
    .map(
      (k) =>
        `<a href="${k === 'examples' ? path('home') + '#projects' : path(k)}" ${k === id ? 'aria-current="page"' : ''}>${labels[k]}</a>`,
    )
    .join('')
  const langs = ['ru', 'en']
    .map((l) =>
      l === lang
        ? `<span aria-current="true">${l.toUpperCase()}</span>`
        : `<a href="${path(self, l)}" hreflang="${l}" lang="${l}" data-lang>${l.toUpperCase()}</a>`,
    )
    .join('<span aria-hidden="true"> / </span>')
  const header = `<a class="skip" href="#main">${t('К содержанию', 'Skip to content')}</a>
    <header><div class="container bar">${logo}
      <nav id="menu" aria-label="${t('Навигация', 'Main navigation')}">${nav}</nav>
      <div class="tools"><div class="langs">${langs}</div>
      ${is404 ? '' : button(title, 'black')}<button type="button" class="menu-btn" aria-expanded="false" aria-controls="menu" aria-label="${t('Меню', 'Menu')}">${icon('menu')}</button></div>
    </div></header>`
  const footer = `<footer><div class="container bar">${logo}<nav aria-label="${t('Внизу страницы', 'Footer')}">${nav}</nav><div class="langs">${langs}</div></div></footer>`
  const crumbs = id === 'home' ? [] : ['home', ...(service ? ['services'] : guide ? ['guides'] : []), id]
  const crumbTitle = (k) => labels[k] || articles[lang][k].title
  const breadcrumb = crumbs.length
    ? `<nav class="crumb" aria-label="${t('Путь по сайту', 'Breadcrumb')}">${crumbs.map((k) => (id === k ? `<span aria-current="page">${crumbTitle(k)}</span>` : `<a href="${path(k)}">${crumbTitle(k)}</a>`)).join(' <span>/</span> ')}</nav>`
    : ''
  const rows = (ids) =>
    `<div class="rows">${ids.map((key) => `<a href="${path(key)}" ${services.includes(key) ? 'data-task="' + key + '"' : ''}><span>${labels[key] || articles[lang][key].title}</span>${icon('plus')}</a>`).join('')}</div>`
  const groups =
    () => `<section class="section tasks"><div class="line"><h2>${t('С чего начнём?', 'Where should we start?')}</h2><a href="#project" data-other class="text-link">${icon('plus')}${names.other}</a></div>
    <div class="columns">${[
      [
        'box',
        t('Запустить продукт', 'Launch a product'),
        t(
          'Проверить идею, открыть интернет-магазин или выпустить приложение для клиентов.',
          'Test an idea, open a store or release an app for your customers.',
        ),
        ['mvp', 'sites', 'mobile'],
      ],
      [
        'network',
        t('Автоматизировать', 'Automate a workflow'),
        t(
          'Разобрать бизнес-процессы и связать продажи, закупки и склад с помощью CRM и ERP.',
          'Map business processes and connect sales, purchasing and inventory with CRM and ERP software.',
        ),
        ['business', 'automation', 'web'],
      ],
      [
        'tool',
        t('Доработать', 'Improve a product'),
        t(
          'Исправить ошибку, добавить функцию или разобраться в коде после смены команды.',
          'Fix a bug, add a feature or review an inherited codebase.',
        ),
        ['audit'],
      ],
    ]
      .map(
        ([glyph, heading, desc, keys]) =>
          `<div>${icon(glyph)}<h3>${heading}</h3><p>${desc}</p>${rows(keys)}</div>`,
      )
      .join('')}</div></section>`
  const guidesList = () =>
    `<section class="section split"><h2>${t('Полезные материалы', 'Practical guides')}</h2>${rows(guides)}</section>`
  const process =
    () => `<section class="section split"><h2>${t('Как строится проект', 'How a project works')}</h2><div class="timeline">${[
      [
        t('Разбираем задачу', 'Map the task'),
        t(
          'Вы получите схему одного сценария. На ней выберете действия, без которых первый запуск не имеет смысла.',
          'Review one user journey and decide which actions are essential for launch.',
        ),
      ],
      [
        t('Проверяем решение', 'Try the flow'),
        t(
          'На прототипе пройдёте путь пользователя и решите, что изменить до начала разработки.',
          'Walk through the prototype and choose what to adjust before development.',
        ),
      ],
      [
        t('Собираем и проверяем', 'Build and review'),
        t(
          'На тестовой версии сверите результат с критериями приёмки и решите, готов ли продукт к выпуску.',
          'Use the test build to check acceptance criteria and make a release decision.',
        ),
      ],
      [
        t('Планируем развитие', 'Decide what comes next'),
        t(
          'По данным о целевом действии и вопросам пользователей выберете, что исправить или добавить дальше.',
          'Review completion data and feedback to prioritise the next fix or feature.',
        ),
      ],
    ]
      .map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`)
      .join('')}</div></section>
    <section class="section split"><h2>${t('От чего зависит стоимость', 'What affects the estimate?')}</h2><div><p>${t('Для обычной записи достаточно расписания и проверки мест. Предоплата добавляет резерв, отказ платежа и возврат. Сопоставьте два варианта до выбора функций.', 'A basic booking needs availability checks. Taking payment also means handling holds, failed transactions and refunds. Compare the two scopes before deciding.')}</p><a class="text-link" href="${path('pricing')}">${t('Как формируется оценка', 'How estimates work')}</a></div></section>`
  const intro = (action = '') =>
    `<section class="intro"><h1>${h1}</h1><p>${description}</p>${action}</section>`
  const pair = (heading, body) =>
    `<section class="section split"><h2>${heading}</h2><div>${body}</div></section>`
  const table = (matrix) =>
    `<table>${matrix.map((row, i) => `<tr>${row.map((cell) => (i ? `<td>${cell}</td>` : `<th scope="col">${cell}</th>`)).join('')}</tr>`).join('')}</table>`
  function home() {
    return `<section class="hero"><div class="pitch"><h1>${t('<span>Разрабатываем</span> <span>сайты, приложения</span> <span>и сложные IT-системы</span>', 'Custom websites, apps and business software')}</h1>
      <p>${description}</p><div class="actions">${button()}<a href="#demo" data-launch-order aria-haspopup="dialog" class="btn pale">${icon('play')}${t('Попробовать демо', 'Try the demo')}</a></div>
      <a href="${path('business')}" data-task="business" class="text-link business-link">${icon('network')}${t('B2B · Анализ процессов, CRM и ERP', 'B2B · Business analysis, CRM and ERP')}</a></div>${logistics(t)}</section>
      ${groups()}${workSection(projects, path, t)}${proposal(t)}${caseContent}${process()}${guidesList()}`
  }
  function detail(s) {
    const relatedProject = Object.entries(projects).find(([, item]) => item.service === id)
    const projectLink = relatedProject
      ? `<a class="text-link" href="${path(relatedProject[0])}">${icon('layers')}${esc(relatedProject[1].name)} · ${relatedProject[1].type}</a>`
      : ''
    return (
      (s.stages
        ? `<div class="business-hero">${intro(button(s.action))}${logistics(t, 'example')}</div>`
        : intro(button(variant ? s.alt[1] : s.action))) +
      pair(
        t('С чем можно прийти', 'What we can help with'),
        `<ul>${s.tasks.map((x) => '<li>' + x + '</li>').join('')}</ul>`,
      ) +
      (s.stages
        ? pair(
            t('От анализа до внедрения', 'From discovery to rollout'),
            `<div class="timeline">${s.stages.map(([heading, body]) => `<div><h3>${heading}</h3><p>${body}</p></div>`).join('')}</div>`,
          )
        : `<section id="example" class="section split"><div><p class="caption">${icon('code')}${t('Демо · пример задачи', 'Demo · sample project')}</p><h2>${s.example}</h2></div><div>${s.steps.map((x) => '<p>' + x + '</p>').join('')}
      ${projectLink}${['mobile', 'mvp'].includes(id) ? `<a class="text-link" href="${path('home')}#booking">${icon('play')}${t('Попробовать запись', 'Try the booking flow')}</a>` : ''}</div></section>`) +
      pair(
        t('Состав работ', 'Scope of work'),
        `<p>${s.work}</p><h3>${t('С вашей стороны', 'Your input')}</h3><p>${s.owner}</p><h3>${t('Что влияет на стоимость и сроки', 'Budget and timing')}</h3><p>${s.cost}</p><a class="text-link" href="${path('pricing')}">${t('Как оценить проект', 'How to estimate a project')}</a>`,
      ) +
      pair(
        t('Частые вопросы', 'Common questions'),
        s.faq
          .map(([q, a]) => `<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`)
          .join(''),
      ) +
      pair(t('По теме', 'Related reading'), rows(s.related))
    )
  }
  function pricing() {
    return (
      intro(button(t('Запросить оценку', 'Request an estimate'))) +
      `<section class="section"><p class="caption">${icon('code')}${t('Демо · пример задачи', 'Demo · sample project')}</p><h2>${t('Две версии записи на занятие', 'Two ways to book a class')}</h2>
      ${table(
        t(
          [
            ['Работа', 'Базовая запись', 'С предоплатой'],
            ['Расписание', 'Проверить, свободно ли место', 'Удержать место до ответа платёжной системы'],
            [
              'Подтверждение',
              'Создать запись и уведомить клиента',
              'Проверить статус платежа и исключить повторное списание',
            ],
            ['Сбой', 'Предложить другое время', 'Освободить резерв и дать повторить оплату'],
            ['Отмена', 'Освободить место', 'Применить правило возврата и проверить зачисление'],
          ],
          [
            ['Work', 'Basic booking', 'With prepayment'],
            ['Timetable', 'Check the place is open', 'Hold it until the provider replies'],
            ['Confirmation', 'Book and notify', 'Verify payment and prevent a second charge'],
            ['Failure', 'Offer another time', 'Release the hold and allow a retry'],
            ['Cancellation', 'Free up the place', 'Apply the refund policy and reconcile the payment'],
          ],
        ),
      )}<a class="text-link" href="${path('home')}#scope">${t('Собрать свой вариант', 'Choose your scope')}</a></section>` +
      pair(
        t('Разовые и регулярные расходы', 'One-off and recurring costs'),
        `<h3>${t('Разработка', 'Development')}</h3><p>${t('Проектирование, интерфейсы, программирование, интеграции, проверка и выпуск входят в отдельную оценку. Если у платёжной системы нет тестового режима, сначала уточним, как безопасно проверять операции.', 'Design, implementation, integrations, testing and release make up the initial work. If a payment provider lacks a sandbox, we’ll first clarify how to test transactions safely.')}</p>
      <h3>${t('После запуска', 'After launch')}</h3><p>${t('Хостинг, хранение данных, сообщения и комиссии платёжной системы могут оплачиваться регулярно. Объём поддержки и новые функции обсуждаются отдельно.', 'Hosting, storage, messages and processing fees may recur. Support and future features have their own scope.')}</p>`,
      ) +
      pair(
        t('Что подготовить', 'What to bring'),
        `<p>${t('Назовите цель, пользователей, обязательные функции и ограничения. Чтобы сузить оценку, пригодятся примеры данных без личной информации и описание существующих систем. Если пока есть только цель, начните с неё.', 'Describe the goal, audience, essentials and constraints. Anonymised sample records and notes on existing tools can narrow the estimate. A goal alone is enough to start.')}</p>${rows(['brief', 'business', 'services'])}`,
      )
    )
  }
  function article(a) {
    return `<article>${intro()}<div class="reading">
      ${a.sections.map(([heading, ...copy], i) => `<h2>${heading}</h2>${copy.map((p) => '<p>' + p + '</p>').join('')}${i === 0 && a.table ? table(a.table) : ''}`).join('')}
      ${a.warning ? '<p class="notice">' + a.warning + '</p>' : ''}
      <div class="spec"><h2>${t('Чек-лист', 'Checklist')}</h2><ul id="checklist">${a.checklist.map((x) => '<li>' + x + '</li>').join('')}</ul>
      <button type="button" data-copy="checklist" class="btn pale">${icon('copy')}${t('Скопировать чек-лист', 'Copy checklist')}</button></div>
      <h2>${t('Следующий шаг', 'Next step')}</h2>${rows(a.next)}</div></article>`
  }
  const content = project
    ? projectPage(project, t, button, path, names[project.service])
    : service
      ? detail(service)
      : guide
        ? article(guide)
        : id === 'home'
          ? home()
          : id === 'services'
            ? intro(button()) + groups() + workSection(projects, path, t)
            : id === 'pricing'
              ? pricing()
              : id === 'guides'
                ? intro() + guidesList()
                : is404
                  ? intro(`<a class="btn" href="${path('home')}">${labels.home}</a>`)
                  : intro()
  const pageTitle =
    (project
      ? project.name + ' · ' + project.type
      : id === 'home'
        ? t(
            'Заказная разработка сайтов, приложений и IT-систем',
            'Custom websites, apps and business software',
          )
        : h1) +
    ' — ' +
    config.name
  const schema = [{ '@type': 'Organization', name: config.name, url: absolute('home') }]
  if (crumbs.length && !is404)
    schema.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((key, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: project && key === id ? project.name : crumbTitle(key),
        item: absolute(key),
      })),
    })
  if (guide)
    schema.push({ '@type': 'Article', headline: h1, description, inLanguage: lang, url: absolute(id) })
  const analytics = config.analytics.languages.includes(lang) && !is404
  const json = (data) => JSON.stringify(data).replaceAll('<', '\\u003c')
  return `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pageTitle)}</title><meta name="description" content="${esc(description)}">
${is404 || config.test ? '<meta name="robots" content="noindex">' : ''}
${
  is404
    ? ''
    : `<link rel="canonical" href="${absolute(id)}">
<link rel="alternate" hreflang="ru" href="${absolute(id, 'ru')}">
<link rel="alternate" hreflang="en" href="${absolute(id, 'en')}">
<link rel="alternate" hreflang="x-default" href="${absolute(id, 'en')}">
<meta property="og:url" content="${absolute(id)}">`
}
${project ? `<meta property="og:image" content="${config.origin + project.screens[0].src}"><meta property="og:image:alt" content="${esc(project.screens[0].alt)}">` : ''}
<meta property="og:title" content="${esc(pageTitle)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="${guide ? 'article' : 'website'}"><meta property="og:locale" content="${t('ru_RU', 'en_US')}">
<link rel="icon" href="/mark.svg"><link rel="preload" href="/${t('cyrillic', 'latin')}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">${id === 'home' || id === 'business' ? '<link rel="stylesheet" href="/supply.css">' : ''}<noscript><link rel="stylesheet" href="/noscript.css"></noscript><script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': schema })}</script>
<script type="module" src="/app.js"></script></head>
<body data-page="${id}" data-variant="${id === 'mvp' ? config.variant : ''}" data-test="${config.test}" ${analytics ? `data-analytics="available"` : ''}>
${header}
${analytics ? `<aside class="container privacy"><details open><summary>${t('Настройки аналитики', 'Analytics settings')}${icon('plus')}</summary><p>${t('Можно разрешить статистику посещений и источников перехода. Это не влияет на отправку заявки.', 'Allow visit and referral measurement. Your choice doesn’t affect enquiries.')}</p><button data-allow="yes" class="btn">${t('Разрешить', 'Allow')}</button> <button data-allow="no" class="btn pale">${t('Отказаться', 'Decline')}</button><p role="status"></p></details></aside>` : ''}
<main id="main" class="container">${breadcrumb}${content}${is404 ? '' : projectForm(t, config, lang, names, project?.service || (service ? id : ''))}</main>${footer}

</body></html>`
}
