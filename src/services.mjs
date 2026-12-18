// Each service owns its own landing copy, example and acceptance test.
export const serviceCopy = {
  ru: {
    mvp: {
      title: 'Разработка MVP для проверки идеи',
      lead: 'Выберем одно действие, ради которого человек откроет продукт. Разберём, что нужно для первого запуска и какие функции могут подождать.',
      action: 'Обсудить первую версию',
      alt: ['Какие функции нужны для запуска MVP?', 'Определить состав первой версии'],
      tasks: [
        'Проверить интерес к новой услуге',
        'Показать сценарий будущим пользователям',
        'Провести первые реальные заказы',
      ],
      example: 'Запись на тренировку',
      steps: [
        'В прототипе клиент выбрал бы занятие, время и увидел подтверждение. Так можно заметить, что человеку непонятно, где проходит занятие.',
        'В MVP — минимальной рабочей версии — запись уже попадала бы в расписание тренера. При одновременном выборе последнего места только один клиент получил бы подтверждение.',
        'Чтобы проверить спрос, сравнили бы число начавших запись и число подтверждений. Отдельно проверили бы, сколько записавшихся пришли. Абонементы можно отложить.',
      ],
      work: 'Опишем гипотезу и критерий проверки, соберём прототип, затем согласуем рабочую версию. Подготовим основной сценарий, обработку ошибок и события для измерения результата.',
      owner:
        'Нужны люди для проверки и решение о том, какой результат оправдает следующий выпуск. Если люди бросают запись до выбора времени, сначала разберём причины.',
      cost: 'Макет можно проверить без базы данных. Для реальных записей понадобятся расписание, права тренера и защита от двойной брони. Оплата добавит отдельную проверку возвратов.',
      faq: [
        [
          'Можно начать с одной идеи?',
          'Да. Опишите, что сейчас делает человек и где ему трудно. Вместе выберем одно действие для проверки.',
        ],
        [
          'Когда нужен прототип?',
          'Когда сомнение связано с понятностью интерфейса. Чтобы проверить готовность покупать, понадобится возможность сделать настоящий заказ.',
        ],
      ],
      related: ['brief', 'web', 'mobile'],
    },
    sites: {
      title: 'Создание сайтов и интернет-магазинов',
      lead: 'Проведём посетителя от первого вопроса до заявки или покупки. Сделаем так, чтобы редактор мог обновлять страницы и каталог самостоятельно.',
      action: 'Обсудить сайт',
      tasks: [
        'Представить услуги компании',
        'Открыть продажи через каталог',
        'Перенести сайт с сохранением адресов',
      ],
      example: 'От карточки товара до заказа',
      steps: [
        'Покупатель мог бы выбрать размер прямо в карточке. Сайт показал бы остаток со склада и доступные способы доставки.',
        'Перед оплатой магазин повторно проверил бы наличие. Если размер закончился, покупатель смог бы изменить заказ, сохранив остальные товары.',
        'Проверили бы, что один оплаченный заказ попал в систему продаж один раз, а редактор смог заменить фото без помощи разработчика.',
      ],
      work: 'Спроектируем структуру, шаблоны и формы. Настроим управление содержанием, поисковые метаданные, передачу заявок и проверку покупок на мобильных устройствах.',
      owner:
        'С вашей стороны нужны актуальные материалы, правила продажи и доступ к тестовому каталогу. Согласуем, кто заполняет карточки и принимает заказы.',
      cost: 'Срок зависит от числа разных шаблонов, готовности текстов и состояния каталога. Синхронизация остатков и расчёт доставки оцениваются по возможностям внешних систем.',
      faq: [
        [
          'Можно сделать только одну страницу?',
          'Да. Для отдельной услуги достаточно объяснить предложение, показать пример и проверить путь заявки до получателя.',
        ],
        [
          'Что делать со старыми ссылками?',
          'Составим карту адресов, настроим переадресацию и проверим внутренние ссылки после переноса.',
        ],
      ],
      related: ['platform', 'web', 'audit'],
    },
    web: {
      title: 'Разработка веб-сервисов и личных кабинетов',
      lead: 'Соберём рабочее пространство в браузере. У каждого участника будут свои действия, данные и понятный следующий шаг.',
      action: 'Обсудить веб-сервис',
      tasks: [
        'Дать клиентам доступ к заказам',
        'Запустить площадку для продавцов',
        'Создать облачный сервис по подписке (SaaS)',
      ],
      example: 'Один заказ, три роли',
      steps: [
        'Покупатель видел бы свои заказы и мог бы задать вопрос о доставке. Продавец обновлял бы статус только по своей части заказа.',
        'Оператор разбирал бы спор по истории изменений. При повторном сообщении склада система сохранила бы одну запись об отгрузке.',
        'Для приёмки попробовали бы открыть чужой заказ по прямой ссылке и убедились бы, что сервер не отдаёт данные.',
      ],
      work: 'Подготовим карту ролей, схему данных, интерфейсы и правила обмена с внешними системами. Проверим ограничения доступа, восстановление данных и нагрузку на ключевые операции.',
      owner:
        'Вы определяете владельца данных и правила видимости. Для обмена понадобятся описание интерфейсов и тестовые записи без личных данных.',
      cost: 'Влияют различия между ролями, объём истории, частота обновлений и требования к изоляции данных разных организаций.',
      faq: [
        [
          'Можно начать с одного кабинета?',
          'Да. Выберем роль, которая чаще других повторяет одну и ту же операцию. Остальные действия пока сможет выполнять оператор.',
        ],
        [
          'Как подготовиться к росту?',
          'Назовите ожидаемые пики активности. Проверим их на тестовых данных и зафиксируем, при какой нагрузке нужен пересмотр архитектуры.',
        ],
      ],
      related: ['platform', 'business', 'automation', 'mobile'],
    },
    mobile: {
      title: 'Разработка мобильных приложений для iOS и Android',
      lead: 'Поможем клиенту записаться, получить напоминание и вернуться за следующей услугой. Подготовим приложение к выпуску в магазинах.',
      action: 'Разобрать путь клиента',
      tasks: [
        'Сократить путь до повторного заказа',
        'Использовать камеру или геолокацию',
        'Сохранить работу при нестабильной связи',
      ],
      example: 'Повторная запись на занятие',
      steps: [
        'При первом визите человек выбрал бы тренировку и слот. Приложение запросило бы разрешение на уведомления после подтверждения, когда польза напоминания понятна.',
        'Из напоминания клиент попадал бы в свою запись. Без разрешения на уведомления время и адрес остались бы доступны в приложении.',
        'Кнопка «Повторить» открыла бы актуальное расписание тренера. Проверили бы путь от первого открытия до подтверждения и отдельно долю повторных записей.',
      ],
      work: 'Продумаем навигацию, согласуем обмен данными с сервером, проверим сборки на устройствах. Подготовим описания разрешений, скриншоты и материалы для отправки на проверку.',
      owner:
        'Владелец продукта предоставляет доступ к учётным записям издателя и утверждает сведения для магазинов. Решение о размещении принимает площадка.',
      cost: 'На оценку влияют число платформ, поддерживаемые устройства, работа без сети, фоновые задачи и готовность серверной части.',
      faq: [
        [
          'Обязательно запускать обе платформы сразу?',
          'Можно начать с платформы, которую чаще использует первая аудитория.',
        ],
        [
          'А если люди приходят по ссылке раз в год?',
          'Для редкой операции удобнее сначала проверить мобильную веб-страницу. Её можно открыть без установки.',
        ],
      ],
      related: ['platform', 'mvp', 'web'],
    },
    business: {
      title: 'Бизнес-анализ и разработка CRM и ERP',
      lead: 'Изучим вашу предметную область и бизнес-процессы. Выясним, где теряются заявки и почему задерживаются заказы. Разработаем и внедрим систему, которая автоматизирует работу отделов по вашим правилам.',
      action: 'Обсудить автоматизацию',
      tasks: [
        'Понять, какие операции стоит автоматизировать в первую очередь и что для этого нужно.',
        'Собрать историю клиентов, договорённости и этапы сделок в системе управления отношениями с клиентами (CRM).',
        'Связать закупки, склад, производство и отгрузку в системе планирования ресурсов предприятия (ERP).',
        'Наладить обмен данными между действующими системами, чтобы отделы не вводили один заказ несколько раз.',
      ],
      stages: [
        [
          'Изучаем предметную область',
          'Поговорим с сотрудниками и проследим путь реального заказа по документам и системам. Зафиксируем термины, роли, правила и исключения, с которыми сталкиваются разные отделы.',
        ],
        [
          'Анализируем процессы',
          'На схеме покажем, кто принимает решения, где возникают задержки и какие данные вводятся повторно. Вместе выберем процесс для первого запуска и показатель, по которому оценим изменения.',
        ],
        [
          'Проектируем решение',
          'Опишем, как будет устроена работа после автоматизации. Подготовим требования, прототип ключевых экранов и план интеграций. Вы сможете согласовать объём первой версии до начала разработки.',
        ],
        [
          'Внедряем поэтапно',
          'Реализуем необходимые функции, перенесём данные и проверим решение с сотрудниками одного подразделения. По итогам пилота решим, что скорректировать перед подключением других отделов.',
        ],
      ],
      order: {
        title: 'Как проходит оптовый заказ',
        situation:
          'Клиент заказал 12 коробок. Менеджеру нужно назвать дату отгрузки. Посмотрите, как ответ зависит от остатков на складе.',
        scenarios: [
          [
            'Всё в наличии',
            'На складе есть все 12 коробок. Система резервирует их и передаёт задание на сборку.',
            'Менеджер видит подтверждённую дату отгрузки и сообщает её клиенту.',
          ],
          [
            'Товара не хватает',
            'Система резервирует 8 коробок со склада и создаёт заявку на закупку недостающих 4 коробок.',
            'Менеджер видит дефицит и может согласовать с клиентом частичную поставку или дождаться даты пополнения.',
          ],
        ],
        sales: 'Продажи',
        entry: 'Менеджер создаёт заказ на 12 коробок. Данные о товарах и количестве поступают на склад.',
        warehouse: 'Склад и закупки',
        reply: 'Ответ клиенту',
      },
      work: 'Согласуем роли и права доступа, разработаем рабочие экраны, настроим автоматические действия и обмен данными. Подготовим сценарии приёмки и инструкции для сотрудников.',
      owner:
        'Понадобится человек, который знает процесс и может согласовать изменения. Для начала достаточно описать один случай, когда работа остановилась или сотрудникам пришлось повторять действия.',
      cost: 'На оценку влияют число подразделений, различия в правилах работы, состояние справочников, объём переноса данных и возможности существующих систем.',
      faq: [
        [
          'Как понять, нужна CRM или ERP?',
          'Если менеджеры теряют договорённости и следующие шаги по сделке, начнём с CRM. Если трудно понять, хватит ли материалов для выполнения заказа, разберём планирование и учёт в ERP. Когда проблема возникает на стыке отделов, проверим обмен данными между системами.',
        ],
        [
          'Можно начать без технического задания?',
          'Да. На встрече разберём один процесс. По итогам анализа у вас будут схема текущей работы, требования к изменениям и приоритеты для первого этапа.',
        ],
        [
          'Что делать, если у нас уже есть корпоративная система?',
          'Проверим, что можно настроить в ней, где нужна доработка, а где достаточно связать её с другим сервисом. Сравним варианты по объёму работ и рискам перехода.',
        ],
        [
          'Как проверить эффект автоматизации?',
          'Для оптовых заказов можно сравнить время от получения заявки до подтверждения даты отгрузки и долю заказов, требующих ручного исправления. До пилота зафиксируем исходные значения, после него сравним заказы одного типа.',
        ],
      ],
      related: ['automation', 'web', 'audit'],
    },
    automation: {
      title: 'Автоматизация бизнес-процессов и интеграции',
      lead: 'Перенесём один процесс из переписки в систему, где у каждой заявки есть статус, срок и ответственный.',
      action: 'Описать процесс',
      tasks: [
        'Связать продажи и бухгалтерию',
        'Упростить согласование закупок',
        'Настроить бота для сбора обращений',
      ],
      example: 'Согласование закупки',
      steps: [
        'Если счета теряются в переписке, сотрудник мог бы создать заявку с суммой и основанием. Черновик видел бы только автор, после отправки — ещё и руководитель отдела.',
        'Руководитель вернул бы заявку с причиной или согласовал её. При превышении лимита потребовалось бы решение финансового директора. Автор не мог бы одобрить свою закупку.',
        'В учётную систему попадала бы только утверждённая заявка. Для приёмки отправили бы её повторно и проверили одну запись, историю решений и доступ каждого участника.',
      ],
      work: 'Изучим, как сотрудники обрабатывают заявки и что делают в спорных случаях. Настроим права доступа и обмен данными с системой управления клиентами (CRM) или планирования ресурсов предприятия (ERP). Бот сможет присылать напоминания. Искусственный интеллект может предложить категорию по тексту счёта, а спорное решение останется за человеком.',
      owner:
        'Владелец процесса утверждает лимиты, ответственных, доступ к данным и порядок ручной обработки при недоступности внешней системы.',
      cost: 'Оценка зависит от числа маршрутов, качества справочников и наличия поддерживаемого способа обмена данными. Отдельная работа — разобрать дубли перед переносом.',
      faq: [
        [
          'Как понять, что стало удобнее?',
          'Сравните время от отправки до решения для заявок одного типа и долю возвратов на уточнение.',
        ],
        [
          'Придётся менять действующую CRM?',
          'Сначала проверим, можно ли добавить недостающий шаг в текущую систему и связать её с остальными.',
        ],
      ],
      related: ['business', 'web', 'audit'],
    },
    audit: {
      title: 'Аудит и доработка действующего продукта',
      lead: 'Найдём причину сбоя или разберём унаследованный проект. Определим границы первого изменения и способ вернуться к стабильной версии.',
      action: 'Обсудить доработку',
      tasks: ['Исправить конкретную ошибку', 'Сменить подрядчика', 'Поэтапно обновить большую систему'],
      example: 'Ошибка при оформлении заказа',
      steps: [
        'Сначала воспроизвели бы сбой на тестовой копии с теми же шагами и способом доставки. По обезличенным журналам проследили бы запрос от корзины до системы заказов.',
        'Если причина в повторной отправке при медленном ответе, добавили бы проверку уникальности заказа на сервере и тест на двойное нажатие.',
        'После выпуска сверили бы число заказов и платежей. При росте ошибок остановили бы раскатку, вернули предыдущую сборку и проверили затронутые заказы по списку.',
      ],
      work: 'Для точечного исправления подготовим воспроизводимый тест и небольшой выпуск. Для модернизации сначала составим карту зависимостей, выделим заменяемый модуль и перенесём операции по одной.',
      owner:
        'Нужны ответственный за выпуск и согласованное окно изменений. Доступ к коду и тестовой среде оформим отдельно. Не присылайте ключи в форме.',
      cost: 'Важны возможность повторить сборку, состояние тестов, доступность предыдущей версии и совместимость изменений с существующими данными.',
      faq: [
        [
          'Что делать, если документации нет?',
          'Начнём со сборки и опишем фактический запуск и зависимости. Лишь затем выберем первое изменение.',
        ],
        [
          'Можно ограничиться аудитом?',
          'Да. Результатом будет список рисков с приоритетами и предложением первого проверяемого изменения.',
        ],
      ],
      related: ['handover', 'web', 'automation'],
    },
  },
  en: {
    mvp: {
      title: 'MVP development for early-stage products',
      lead: 'Start with the one thing your users need to do. We’ll map out what to build first, what to test and what can wait.',
      action: 'Plan my MVP',
      alt: ['What should go into your first release?', 'Define my first release'],
      tasks: [
        'Test demand for a service',
        'Put a prototype in front of users',
        'Process your first real orders',
      ],
      example: 'Will players book a lesson?',
      steps: [
        'A clickable prototype could show whether someone understands how to pick a class and find the court. The coach’s calendar would stay untouched.',
        'A minimum viable product (MVP) would put a real booking on the calendar. If two players picked the last spot, only one could claim it.',
        'We’d compare booking starts with confirmations, then check attendance. A membership system could wait until we know players want to come back.',
      ],
      work: 'Define a testable assumption, sketch the journey and agree on a release boundary. Build the core flow, handle likely errors and instrument the key action.',
      owner:
        'Identify people who can try the product and decide what would justify a second release. If people leave before choosing a time, find out why before expanding the feature set.',
      cost: 'Real reservations need a shared calendar, permissions and protection against double bookings. Taking payment adds refunds and failure recovery.',
      faq: [
        [
          'Do I need a specification?',
          'Start with what your audience does today and where they struggle. That gives us a concrete assumption to test.',
        ],
        [
          'When is a prototype enough?',
          'Use one to check comprehension. To test willingness to pay, give people a genuine way to order.',
        ],
      ],
      related: ['brief', 'web', 'mobile'],
    },
    sites: {
      title: 'Website and ecommerce development',
      lead: 'Give visitors a clear path from a search result to an enquiry or purchase. Keep everyday publishing in your editors’ hands.',
      action: 'Discuss a website',
      tasks: [
        'Explain a complex service',
        'Open an online store',
        'Move a site while preserving useful links',
      ],
      example: 'From product page to paid order',
      steps: [
        'A shopper could pick a size and see stock and shipping options on the product page.',
        'The store would check availability again before payment. If the last unit sold, the shopper could change the size and keep the rest of the basket.',
        'We’d check that a successful payment creates a single order and an editor can replace a product photo without a developer.',
      ],
      work: 'Map navigation and templates, implement content editing, prepare search metadata and connect enquiry forms or checkout to your sales tools.',
      owner:
        'Bring current copy, sales policies and sample catalogue data. Decide who will populate product pages and handle incoming orders.',
      cost: 'The number of distinct templates, the state of the catalogue and the delivery provider’s integration options shape the estimate.',
      faq: [
        [
          'Can we start with a single page?',
          'Yes. One service, a relevant example and a tested enquiry path can support a focused campaign.',
        ],
        [
          'What happens to existing links?',
          'We map existing addresses, redirect moved pages and check links after the switch.',
        ],
      ],
      related: ['platform', 'web', 'audit'],
    },
    web: {
      title: 'Custom web app development',
      lead: 'Bring orders, messages and decisions into one browser workspace. Each person sees the records they need and the actions they can take.',
      action: 'Plan a web app',
      tasks: [
        'Let customers track orders',
        'Launch a marketplace',
        'Build subscription software as a service (SaaS)',
      ],
      example: 'One order, three views',
      steps: [
        'A buyer could see their order and ask about delivery. Each seller could update only their part of the shipment.',
        'A support agent could resolve disputes using the event history. If a warehouse sent the same update twice, it would still appear once.',
        'To test permissions, we’d try another buyer’s order link and verify the server withholds the data.',
      ],
      work: 'Design the roles and data model, build the interface and connect external systems. Test access controls, recovery and busy periods.',
      owner:
        'Name the owner of each record and decide which fields each role can read or change. Provide integration documentation and anonymised samples.',
      cost: 'Factors include role complexity, record history, refresh frequency and separation between customer organisations.',
      faq: [
        [
          'Can we launch with one role?',
          'Yes. Pick the most repetitive job and let an operator handle uncommon exceptions at first.',
        ],
        [
          'How do we prepare for growth?',
          'Estimate peak activity and test with synthetic traffic. Agree on the point at which to revisit the design.',
        ],
      ],
      related: ['platform', 'business', 'automation', 'mobile'],
    },
    mobile: {
      title: 'Mobile app development for iOS and Android',
      lead: 'Help customers book a service, get a timely reminder and return for their next visit. Prepare the app for store review.',
      action: 'Map my customer journey',
      tasks: ['Make repeat orders easier', 'Use location or the camera', 'Support unreliable connections'],
      example: 'Booking the next lesson',
      steps: [
        'A first-time player could pick a class and a time. We’d ask about notifications once a booking exists and a reminder has a clear purpose.',
        'A reminder would open that booking. Players who decline notifications could still find the address and time in the app.',
        'Book again would show live availability. We’d track first confirmations and repeat bookings separately.',
      ],
      work: 'Design navigation, connect the app to your backend and test builds on devices. Prepare permission explanations, screenshots and store submissions.',
      owner:
        'Provide access to publisher accounts and approve store information. Each store makes its own review decision.',
      cost: 'Platform coverage, offline behaviour, supported devices and the readiness of your backend drive the scope.',
      faq: [
        [
          'Do we need both platforms on day one?',
          'You can start with the platform your first customers use most.',
        ],
        [
          'What if people visit once a year?',
          'A mobile web page may be easier to open for an occasional transaction. Test that journey first.',
        ],
      ],
      related: ['platform', 'mvp', 'web'],
    },
    business: {
      title: 'Business analysis and CRM/ERP development',
      lead: 'We study how your business works, from industry rules to everyday tasks. We trace missed enquiries, duplicate entries and delayed orders, then build and roll out software that fits your operations.',
      action: 'Discuss workflow automation',
      tasks: [
        'Decide which processes to automate first and what each change will require.',
        'Keep customer history, commitments and deal stages together in a customer relationship management (CRM) system.',
        'Coordinate procurement, inventory, production and shipping with enterprise resource planning (ERP) software.',
        'Connect existing systems so each team can work from the same order without retyping it.',
      ],
      stages: [
        [
          'Understand your business',
          'We interview the people doing the work and follow an actual order through documents and systems. We record the terms, responsibilities, business rules and exceptions each team relies on.',
        ],
        [
          'Map the current process',
          'We identify who makes each decision, where work stalls and which fields people enter twice. Together we pick a first workflow and agree on how to measure the change.',
        ],
        [
          'Design the new workflow',
          'You get a map of the proposed process, requirements, a prototype of the key screens and an integration plan. You can review the scope before development starts.',
        ],
        [
          'Roll out in stages',
          'We build the first release, migrate records and run a pilot with one department. Feedback from the pilot guides changes before other teams join.',
        ],
      ],
      order: {
        title: 'A wholesale order from sales to shipping',
        situation:
          'A customer orders 12 boxes and needs a shipping date. Change the stock level to see how the sales team’s next step changes.',
        scenarios: [
          [
            'In stock',
            'All 12 boxes are available. The system reserves them and sends a picking request to the warehouse.',
            'The sales rep sees the confirmed shipping date and shares it with the customer.',
          ],
          [
            'Short on stock',
            'Only 8 boxes are available. The system reserves them and raises a purchase request for the remaining 4.',
            'The rep can offer a partial shipment or wait for a restock date before making a commitment.',
          ],
        ],
        sales: 'Sales',
        entry:
          'A sales rep enters an order for 12 boxes. The warehouse receives the items and quantities automatically.',
        warehouse: 'Inventory and purchasing',
        reply: 'Customer update',
      },
      work: 'We define access by role, build staff interfaces, automate recurring actions and connect systems. We also prepare acceptance tests and instructions for the people using the software.',
      owner:
        'Choose a process owner who can explain current practices and approve changes. Start with one example of a delay or a task that employees have to repeat.',
      cost: 'The estimate depends on the teams involved, differences in their rules, data quality and volume, and the integration options available in existing systems.',
      faq: [
        [
          'Do we need a CRM or an ERP system?',
          'If sales reps lose track of promises or follow-ups, start with CRM. If the team struggles to check material availability, look at ERP planning and inventory. If the issue arises between teams, check how the systems exchange information.',
        ],
        [
          'Can we start without a specification?',
          'Yes. We can start by walking through a single process. The analysis will give you a process map, requirements and priorities for the first release.',
        ],
        [
          'What if we already have business software?',
          'We check which needs can be met through configuration, which require custom features and which call for an integration. We compare the work and transition risks for each option.',
        ],
        [
          'How would we measure the impact?',
          'For wholesale orders, we could track the time from enquiry to a confirmed shipping date and the share of orders requiring manual corrections. We would establish a baseline before the pilot and compare equivalent orders afterwards.',
        ],
      ],
      related: ['automation', 'web', 'audit'],
    },
    automation: {
      title: 'Custom workflow automation and integrations',
      lead: 'Move a process out of inboxes. Give every request a clear owner, deadline and status.',
      action: 'Map my workflow',
      tasks: [
        'Connect sales with accounting',
        'Route purchase approvals',
        'Collect requests through a bot',
      ],
      example: 'Approving a purchase request',
      steps: [
        'An employee could enter an amount and a reason. A draft would be visible to its author alone. Submission would give the department manager access.',
        'The manager could return the request with a reason or approve it. Above a threshold the finance director would also review it. Authors could never approve their own requests.',
        'Only approved requests would reach accounting. We’d replay a submission and verify one entry, the decision trail and permissions for each role.',
      ],
      work: 'Map the common path and exceptions, define permissions and connect your customer relationship management (CRM) or enterprise resource planning (ERP) software. A bot could send reminders. An AI model could suggest an invoice category and leave ambiguous decisions to a reviewer.',
      owner: 'Approve spending thresholds, delegates, data access and a manual route for outages.',
      cost: 'Routing rules, duplicate records and the availability of supported integration methods affect delivery. Data cleanup needs its own estimate.',
      faq: [
        [
          'How can we measure improvement?',
          'Compare decision time and the share of requests returned for missing information for similar types of purchase.',
        ],
        [
          'Must we replace our CRM?',
          'First we’d check whether your current tools can handle the missing step through an integration.',
        ],
      ],
      related: ['business', 'web', 'audit'],
    },
    audit: {
      title: 'Software audits and modernisation',
      lead: 'Take over an existing project or resolve a specific fault. Identify a safe first change and a way back to the last stable release.',
      action: 'Discuss my existing product',
      tasks: ['Fix a recurring error', 'Switch development partners', 'Modernise a system in stages'],
      example: 'An intermittent checkout error',
      steps: [
        'We’d reproduce the order on a test system using the same shipping option. Redacted logs could show where the request breaks between the cart and the order service.',
        'If retries created duplicates, we’d enforce a unique order reference on the server and add a test for double clicks.',
        'After release, we’d reconcile payments with orders. If errors climbed, we’d pause rollout, restore the previous build and review affected orders.',
      ],
      work: 'For a targeted fix, isolate the failure and ship a small tested patch. For a larger migration, map dependencies and replace a single component one operation at a time.',
      owner:
        'Name a release owner and agree on a change window. Arrange private access to a test environment separately. Keep secrets out of the enquiry form.',
      cost: 'The ability to reproduce builds, existing test coverage, rollback options and data compatibility determine how much preparation is needed.',
      faq: [
        [
          'What if there are no handover notes?',
          'We’ll rebuild the project and document its actual dependencies before choosing a change.',
        ],
        [
          'Can we stop after the audit?',
          'Yes. The output is a prioritised risk list and a proposal for a verifiable first change.',
        ],
      ],
      related: ['handover', 'web', 'automation'],
    },
  },
}
