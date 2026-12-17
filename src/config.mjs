// Populate only after the studio and the client have approved both language versions.
// Each language needs title, task, constraints, role, demo, result and measurement.
export const caseStudies = []

export function settings(env = process.env, test = false) {
  const port = Number(env.PORT || 4617)
  const siteUrl = test ? 'http://127.0.0.1:' + port : env.SITE_URL
  if (!siteUrl) throw Error('Set SITE_URL or use --local-test')
  const url = new URL(siteUrl)
  if ((!test && url.protocol !== 'https:') || url.href !== url.origin + '/')
    throw Error('Expected a site origin')
  const link = (value) => {
    if (!value) return ''
    if (new URL(value).protocol !== 'https:') throw Error('Expected an HTTPS document URL')
    return value
  }
  const channels = {}
  if (!test && env.CONTACT_EMAIL) channels.email = 'mailto:' + env.CONTACT_EMAIL
  if (!test && /^\+\d{8,15}$/.test(env.CONTACT_PHONE)) channels.phone = 'tel:' + env.CONTACT_PHONE
  if (!test && /^[A-Za-z0-9_]{5,32}$/.test(env.CONTACT_TELEGRAM || ''))
    channels.telegram = 'https://t.me/' + env.CONTACT_TELEGRAM
  const policy = { ru: link(env.PRIVACY_RU), en: link(env.PRIVACY_EN) }
  const consent = { ru: env.CONSENT_RU || '', en: env.CONSENT_EN || '' }
  for (const lang of ['ru', 'en']) {
    if (consent[lang] && !policy[lang]) throw Error('Provide the corresponding privacy document URL')
  }
  return {
    name: env.STUDIO_NAME || 'Abramov Studio',
    origin: url.origin,
    port,
    proxy: !test && env.TRUST_LOCAL_PROXY === 'true',
    test,
    db: test ? ':memory:' : env.LEADS_DB,
    channels,
    policy,
    consent,
    methods: ['email', ...Object.keys(channels).filter((k) => k !== 'email')],
    analytics: {
      gaSecret: test ? '' : env.GA4_SECRET,
      ymSecret: test ? '' : env.METRICA_TOKEN,
      languages: test ? [] : (env.ANALYTICS_LANGS || '').split(',').map((x) => x.trim()),
      ga: /^G-[A-Z0-9]+$/.test(env.GA4_ID) ? env.GA4_ID : '',
      ym: /^\d+$/.test(env.METRICA_ID) ? env.METRICA_ID : '',
    },
    variant: env.MVP_VARIANT === 'B' ? 'B' : 'A',
    about: null,
    cases: caseStudies,
  }
}
