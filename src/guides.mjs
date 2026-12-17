export const articles = {
  ru: {
    brief: {
      title: 'Как описать идею приложения, если нет ТЗ',
      summary:
        'Для первого разговора достаточно одного примера. Кто столкнулся с проблемой, что человек делает сейчас и какое действие должно стать проще?',
      sections: [
        [
          'Начните с последнего случая',
          'Вместо списка экранов вспомните конкретный эпизод. Если клиент пишет в чат, чтобы узнать свободное время, посчитайте, сколько раз ему приходится ждать ответа. Так у будущего приложения появится понятная задача.',
        ],
        [
          'Пример заполненного брифа',
          'Хочу, чтобы ученики теннисной школы сами выбирали время тренировки. Сейчас администратор сверяется с таблицей и отвечает каждому в чате. Пока он отвечает, свободное время иногда занимает другой ученик.',
          'Для начала хватит одного корта. Ученик выбирает время и получает подтверждение. Администратор видит запись и может её отменить. Оплата пока на месте. Нужно сохранить действующее расписание. Проверим долю записей, которые удалось подтвердить без переписки.',
        ],
        [
          'Отделите обязательное от желательного',
          'Уберите одну функцию мысленно. Если без неё клиент не может закончить запись, верните её в первый выпуск. Если исчезла только скидка за повторный визит, программу лояльности можно обсудить позже.',
        ],
      ],
      checklist: [
        'Кому и в какой ситуации нужна помощь?',
        'Как человек решает задачу сейчас?',
        'Что должно получиться в конце?',
        'Какие действия нужны для первого запуска?',
        'Что можно отложить?',
        'Какие данные и ограничения нужно учесть?',
        'Как поймём, что стало лучше?',
      ],
      next: ['mvp'],
    },
    platform: {
      title: 'Когда для первого запуска достаточно веб-сервиса',
      summary:
        'Начните с браузера, если человек приходит по ссылке и может завершить задачу за один визит. Для регулярной работы без связи проверьте требования на реальном устройстве.',
      sections: [
        [
          'Проследите один рабочий день',
          'Гостю удобно открыть ссылку из сообщения, выбрать время и закрыть страницу. Тренер открывает расписание много раз в день, иногда в зале со слабой связью. У одного сервиса могут быть разные интерфейсы для этих задач.',
        ],
        [
          'Как принять решение',
          'Запишите устройства и условия, без которых сценарий теряет смысл. Воспроизведите главную операцию на телефонах аудитории. Проверьте потерю сети, запрет уведомлений и повторное открытие после паузы.',
        ],
        [
          'Что пригодится в обеих версиях',
          'Правила расчёта свободных мест и проверку прав лучше хранить на сервере. Тогда браузер и приложение смогут работать с одним расписанием. При переходе всё равно понадобится спроектировать навигацию и проверить выпуск в магазинах.',
        ],
      ],
      table: [
        ['Сценарий', 'С чего начать', 'Что проверить'],
        ['Разовая запись по ссылке', 'Мобильный сайт', 'Путь до подтверждения без установки'],
        ['Работа с таблицей и отчётами', 'Веб-сервис', 'Фильтры и клавиатура на ноутбуке'],
        ['Выездная смена без сети', 'Прототип приложения', 'Синхронизация после восстановления связи'],
        ['Ежедневное напоминание', 'Проверка на устройстве', 'Доставка и путь при запрете уведомлений'],
      ],
      checklist: [
        'Откуда пользователь приходит?',
        'Как часто он возвращается?',
        'Какие устройства у него есть?',
        'Что должно работать без сети?',
        'Нужны ли камера, геолокация или фоновые задачи?',
        'Какой сценарий проверим первым?',
      ],
      next: ['web', 'mobile'],
    },
    handover: {
      title: 'Как передать проект другой команде',
      summary:
        'Сначала проверьте, что у владельца есть контроль над кодом и инфраструктурой. До переключения получите повторяемую тестовую сборку и план возврата.',
      sections: [
        [
          'Зафиксируйте исходную точку',
          'Составьте список работающих версий и открытых проблем. Для каждой системы укажите владельца, способ восстановления доступа и дату продления. Уточните, какие сторонние компоненты требуют отдельной лицензии.',
        ],
        [
          'Пример передачи интернет-магазина',
          'Новая команда могла бы собрать тестовую копию по инструкции, оформить заказ с тестовой оплатой и сверить запись со складом. Если для запуска понадобился файл с ноутбука прежнего разработчика, его назначение нужно выяснить до переключения.',
        ],
        [
          'Проведите пробный выпуск',
          'Назначьте ответственного за решение об откате. Сначала восстановите резервную копию в изолированной среде. После контролируемого выпуска проверьте критические операции, отзовите старые доступы и замените общие ключи.',
        ],
      ],
      warning:
        'Не отправляйте пароли, ключи или выгрузки клиентской базы через открытую форму. Используйте персональные приглашения с ограниченными правами и согласованный защищённый канал.',
      checklist: [
        'Владелец домена, хостинга, магазинов и репозитория',
        'Текущая версия, инструкции сборки и выпуска',
        'Список внешних сервисов, лицензий и сроков продления',
        'Именные роли и доступы без самих ключей',
        'Резервная копия и результат пробного восстановления',
        'Известные риски и критерии отката',
        'Приёмочный сценарий и ответственный за выпуск',
      ],
      next: ['audit'],
    },
  },
  en: {
    brief: {
      title: 'How to brief an app developer without a technical spec',
      summary:
        'Describe a single occasion when someone struggled to get something done. Explain how they handled it and what a better outcome would look like.',
      sections: [
        [
          'Start with an incident',
          'A player wants to book a court, messages the front desk and waits for a reply. Count the exchanges it takes to confirm a place. That gives you a problem you can observe.',
        ],
        [
          'A completed sample brief',
          'I want players at a tennis school to choose a lesson time themselves. Our receptionist checks a spreadsheet and replies in chat. A slot sometimes goes to someone else before the player replies.',
          'We can start with one court. Players should pick a time and get confirmation. Staff should see the booking and be able to cancel it. Keep payment at the front desk and retain the current timetable. Measure the share of reservations confirmed without a conversation.',
        ],
        [
          'Draw a release boundary',
          'Take out one feature at a time. If the customer can no longer finish the booking, put it back. If they only lose a return visit discount, the loyalty scheme can probably wait.',
        ],
      ],
      checklist: [
        'Who needs help and when?',
        'What do they do today?',
        'What should they accomplish?',
        'Which actions are essential at launch?',
        'What can wait?',
        'What existing data and constraints matter?',
        'How will we measure the change?',
      ],
      next: ['mvp'],
    },
    platform: {
      title: 'Web app or mobile app for your first release?',
      summary:
        'Start in a browser when users arrive by link and finish in one visit. If they need dependable offline work, try the critical action on a real device first.',
      sections: [
        [
          'Walk through a typical day',
          'A guest can open a link, choose a lesson and close the page. Coaches may check the timetable dozens of times a day in a building with poor reception. Those jobs can call for different interfaces.',
        ],
        [
          'Test the constraint',
          'List the devices and conditions that make or break the experience. Try the main task on phones your users own. Disconnect the network, decline notifications and reopen after an interruption.',
        ],
        [
          'Preserve shared work',
          'Keep availability rules and permissions on the server so both clients can use one schedule. Moving to an app still involves designing navigation, device testing and store submission.',
        ],
      ],
      table: [
        ['Scenario', 'Start with', 'Test'],
        ['One-off booking by link', 'Mobile website', 'Completion without installation'],
        ['Reports and spreadsheets', 'Web app', 'Filters and laptop keyboard access'],
        ['Field shifts offline', 'App prototype', 'Sync after reconnecting'],
        ['Daily reminders', 'Device trial', 'Delivery and a fallback without permission'],
      ],
      checklist: [
        'How do people find the product?',
        'How often do they return?',
        'Which devices do they use?',
        'What must work offline?',
        'Do we need the camera, location or background tasks?',
        'What will we try first?',
      ],
      next: ['web', 'mobile'],
    },
    handover: {
      title: 'How to hand over a software project',
      summary:
        'Verify ownership of the code and infrastructure. Ask the incoming team to reproduce a test build and rehearse recovery before switching over.',
      sections: [
        [
          'Record the baseline',
          'List live versions and known issues. Identify the owner, recovery route and renewal date for each account. Check which third-party components need their own licence.',
        ],
        [
          'An online store handover',
          'The new team could follow the build notes, place a sandbox order and verify the inventory update. If a file lives only on a former developer’s laptop, find out what it does before making a release.',
        ],
        [
          'Rehearse a release',
          'Choose who can call a rollback. Restore a backup in isolation. After a controlled deployment, check critical operations, remove old access and rotate shared keys.',
        ],
      ],
      warning:
        'Never paste passwords, secret keys or customer exports into a public form. Arrange limited individual invitations and a private channel.',
      checklist: [
        'Domain, hosting, store and repository owners',
        'Live revision, build instructions and release notes',
        'External services, licences and renewals',
        'Named roles and access inventory without secrets',
        'Backup and verified restore',
        'Risks and rollback triggers',
        'Acceptance test and release owner',
      ],
      next: ['audit'],
    },
  },
}
