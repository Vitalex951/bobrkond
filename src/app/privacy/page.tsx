import type { Metadata } from 'next'

import { BRAND, CONTACTS, LEGAL, PRIVACY_PATH } from '@/constants/site'

import './privacy.scss'

const TITLE = 'Политика обработки персональных данных'

const SECTIONS = [
  {
    title: 'Кто обрабатывает данные',
    paragraphs: [
      `${LEGAL.owner}, УНП ${LEGAL.taxNumber}, г.\u00A0${LEGAL.city}, ${LEGAL.street}.`,
      `Телефон: ${CONTACTS.phone}. Почта: ${CONTACTS.email}.`,
    ],
  },
  {
    title: 'Какие данные вы оставляете',
    paragraphs: ['Имя, номер телефона и описание помещения, которые вы сами указываете в форме заявки.'],
  },
  {
    title: 'Зачем они нужны',
    paragraphs: [
      'Чтобы связаться с вами, посчитать стоимость и договориться о замере, установке или обслуживании. Для рассылок и рекламы данные не используются.',
    ],
  },
  {
    title: 'Как они передаются и хранятся',
    paragraphs: [
      'Заявка приходит мастеру сообщением в Telegram, серверы этого сервиса находятся за пределами Беларуси. На самом сайте заявки не сохраняются. Чтобы защитить форму от спама, сайт на короткое время запоминает IP-адрес отправителя.',
      'Данные хранятся, пока они нужны для ответа на заявку и выполнения работ, либо до отзыва согласия.',
    ],
  },
  {
    title: 'Ваши права',
    paragraphs: [
      'Вы можете узнать, какие данные о вас есть, попросить исправить или удалить их и в любой момент отозвать согласие. Для этого позвоните или напишите по контактам выше.',
      'Если вы считаете, что ваши права нарушены, вы можете обратиться в Национальный центр защиты персональных данных Республики Беларусь.',
    ],
  },
]

export const metadata: Metadata = {
  title: `${TITLE} | ${BRAND.name}`,
  alternates: { canonical: PRIVACY_PATH },
}

const PrivacyPage = () => (
  <main className="privacy">
    <h1 className="privacy__title">{TITLE}</h1>
    {SECTIONS.map(({ title, paragraphs }) => (
      <section className="privacy__section" key={title}>
        <h2 className="privacy__subtitle">{title}</h2>
        {paragraphs.map((paragraph) => (
          <p className="privacy__text" key={paragraph}>
            {paragraph}
          </p>
        ))}
      </section>
    ))}
  </main>
)

export default PrivacyPage
