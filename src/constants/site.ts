const DEFAULT_SITE_URL = 'http://localhost:3000'
const PHONE_NUMBER = '375291925383'

export const IS_SITE_PUBLIC = Boolean(process.env.NEXT_PUBLIC_SITE_URL)
// URL подставляет Netlify при сборке
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || DEFAULT_SITE_URL

export const BRAND = {
  name: 'Бобрконд',
  nameStart: 'Бобр',
  nameEnd: 'конд',
  tagline: 'Кондиционеры, установка, сервис',
}

export const SEO = {
  title: 'Кондиционеры в Бобруйске с установкой | Бобрконд',
  description:
    'Подбор, продажа, установка и обслуживание кондиционеров и бризеров в Бобруйске. Выезд по Могилёвской и Минской областям. Бесплатный замер в Бобруйске и районе.',
}

export const CONTACTS = {
  phone: '+375 29 192-53-83',
  phoneHref: `tel:+${PHONE_NUMBER}`,
  email: 'bobrkond@yandex.by',
  emailHref: 'mailto:bobrkond@yandex.by',
  telegramHref: `https://t.me/+${PHONE_NUMBER}`,
  whatsappHref: `https://wa.me/${PHONE_NUMBER}`,
  viberHref: `viber://chat?number=%2B${PHONE_NUMBER}`,
  instagramHref: 'https://ig.me/m/bobrkond',
  instagramProfileHref: 'https://www.instagram.com/bobrkond/',
}

export const LEGAL = {
  owner: 'ИП Тюлькин Александр Сергеевич',
  taxNumber: '791297799',
  city: 'Бобруйск',
  street: 'ул.\u00A0Минская,\u00A097',
}

export const SECTION_ID = {
  top: 'top',
  picker: 'picker-form',
  services: 'services',
  works: 'works',
  steps: 'steps',
  faq: 'faq',
  contacts: 'contacts',
}

export const HOME_PATH = '/'
export const PRIVACY_PATH = '/privacy'
