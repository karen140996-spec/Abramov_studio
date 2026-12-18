# Страницы и поисковые задачи

Пары URL связаны постоянными ключами в `src/routes.mjs`. Запросы обозначают намерения посетителя. Частотность и расходы на привлечение здесь не оценивались.

| Русский адрес | English URL | Что хочет узнать посетитель |
| --- | --- | --- |
| `/ru/` | `/en/` | Как начать заказную разработку с идеей, заданием или готовым кодом |
| `/ru/proekty/cash-flow/` | `/en/projects/cash-flow/` | Как устроены Telegram-бот и мини-приложение для учёта бюджета |
| `/ru/proekty/swell-and-soul/` | `/en/projects/swell-and-soul/` | Как сайт серф-кэмпов помогает выбрать программу и оставить заявку |
| `/ru/uslugi/` | `/en/services/` | Как выбрать услугу по задаче |
| `/ru/uslugi/mvp/` | `/en/services/mvp-development/` | Какой состав первой версии поможет проверить спрос |
| `/ru/uslugi/sayty/` | `/en/services/website-development/` | Как создать сайт или интернет-магазин от страницы до покупки |
| `/ru/uslugi/veb-servisy/` | `/en/services/web-app-development/` | Как разработать личный кабинет, SaaS или площадку с разными ролями |
| `/ru/uslugi/mobilnye-prilozheniya/` | `/en/services/mobile-app-development/` | Как запустить приложение для клиентов на iOS и Android |
| `/ru/uslugi/crm-erp/` | `/en/services/crm-erp-development/` | Как изучить предметную область и процессы компании, выбрать задачи для автоматизации, разработать и внедрить CRM или ERP |
| `/ru/uslugi/avtomatizatsiya/` | `/en/services/workflow-automation/` | Как автоматизировать согласования и связать учётные системы |
| `/ru/uslugi/dorabotka/` | `/en/services/software-modernization/` | Как передать проект, исправить сбой или обновить систему по частям |
| `/ru/stoimost/` | `/en/pricing/` | От чего зависит оценка разработки и регулярные расходы |
| `/ru/materialy/` | `/en/guides/` | Как подготовиться к обсуждению проекта |
| `/ru/materialy/ideya-bez-tz/` | `/en/guides/app-brief/` | Как заполнить бриф без технического задания |
| `/ru/materialy/veb-ili-prilozhenie/` | `/en/guides/web-or-mobile/` | Когда выбрать браузер и когда проверить приложение |
| `/ru/materialy/peredacha-proekta/` | `/en/guides/project-handover/` | Какие доступы и проверки нужны при смене подрядчика |
| `/ru/kontakty/` | `/en/contact/` | Как связаться со студией и что произойдёт после заявки |

Корень `/` отвечает 308 на `/ru/` с сохранением строки запроса. Английская версия каждой пары служит международным вариантом x-default. На главной `#projects` ведёт к примерам работ, `#demo` — к интерактивному заказу, `#booking` — к записи на тренировку, `#scope` — к выбору функций записи. На странице CRM и ERP заказ открывается по `#example`. Неизвестные адреса возвращают 404. Служебные ответы и тестовые страницы исключены из карты сайта.
