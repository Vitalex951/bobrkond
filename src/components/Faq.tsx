import Image from 'next/image'

import { Icon } from '@/components/Icon'
import { getSectionHref } from '@/helpers/getSectionHref'
import { CONTACTS, SECTION_ID } from '@/constants/site'
import logoMark from '@/assets/images/logo-mark.png'

import './Faq.scss'

const QUESTIONS = [
  {
    question: 'Сколько стоит установка?',
    answer:
      'Цена зависит от модели, длины трассы и места для наружного блока. Оставьте заявку, и я посчитаю стоимость для вашего помещения.',
    isOpen: true,
  },
  {
    question: 'Кондиционер нужно покупать самому?',
    answer: 'Нет, я подберу модель под вашу комнату, привезу и установлю.',
  },
  {
    question: 'Сколько стоит замер?',
    answer:
      'В Бобруйске и Бобруйском районе бесплатно. В других местах по договорённости, а консультацию можно получить дистанционно.',
  },
  {
    question: 'Можно ли греться кондиционером зимой?',
    answer:
      'Да, если на это рассчитаны и модель, и монтаж. Скажите об этом сразу, и я подберу подходящий вариант.',
  },
  {
    question: 'Есть ли гарантия?',
    answer: 'Да, она действует и на оборудование, и на монтаж.',
  },
  {
    question: 'Выезжаете за пределы Бобруйска?',
    answer: 'Да, выезжаю по Могилёвской и Минской областям.',
  },
  {
    question: 'Вы работаете с организациями?',
    answer: 'Да, работаю и с юридическими, и с физическими лицами.',
  },
]

export const Faq = () => (
  <section className="section faq" id={SECTION_ID.faq}>
    <h2>Частые вопросы</h2>
    <div className="faq__list">
      {QUESTIONS.map(({ question, answer, isOpen = false }) => (
        <details className="faq__item" key={question} open={isOpen}>
          <summary className="faq__question">
            {question}
            <Icon name="plus" />
          </summary>
          <p className="faq__answer">{answer}</p>
        </details>
      ))}
    </div>
    <aside className="faq__help">
      <Image className="faq__mascot" src={logoMark} alt="" sizes="180px" />
      <h3>Не нашли ответ?</h3>
      <p className="faq__hint">Спросите меня напрямую, помогу разобраться.</p>
      <a className="button" href={CONTACTS.phoneHref}>
        Позвонить
        <Icon name="phone" />
      </a>
      <a className="button button--glass" href={getSectionHref(SECTION_ID.contacts)}>
        Написать
        <Icon name="arrow" />
      </a>
    </aside>
  </section>
)
