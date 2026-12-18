// Stable keys connect the two editorial versions and the lead context.
export const routes = {
  home: ['', ''],
  services: ['uslugi', 'services'],
  cash: ['proekty/cash-flow', 'projects/cash-flow'],
  swell: ['proekty/swell-and-soul', 'projects/swell-and-soul'],
  mvp: ['uslugi/mvp', 'services/mvp-development'],
  sites: ['uslugi/sayty', 'services/website-development'],
  web: ['uslugi/veb-servisy', 'services/web-app-development'],
  mobile: ['uslugi/mobilnye-prilozheniya', 'services/mobile-app-development'],
  business: ['uslugi/crm-erp', 'services/crm-erp-development'],
  automation: ['uslugi/avtomatizatsiya', 'services/workflow-automation'],
  audit: ['uslugi/dorabotka', 'services/software-modernization'],
  pricing: ['stoimost', 'pricing'],
  guides: ['materialy', 'guides'],
  brief: ['materialy/ideya-bez-tz', 'guides/app-brief'],
  platform: ['materialy/veb-ili-prilozhenie', 'guides/web-or-mobile'],
  handover: ['materialy/peredacha-proekta', 'guides/project-handover'],
  contact: ['kontakty', 'contact'],
}
export const services = ['mvp', 'sites', 'web', 'mobile', 'business', 'automation', 'audit']
export const guides = ['brief', 'platform', 'handover']
export const languages = ['ru', 'en']
export const pathFor = (lang, id) =>
  '/' + lang + '/' + (id === 'home' ? '' : routes[id][lang === 'ru' ? 0 : 1] + '/')
export const pages = languages.flatMap((lang) =>
  Object.keys(routes).map((id) => ({ lang, id, path: pathFor(lang, id) })),
)
