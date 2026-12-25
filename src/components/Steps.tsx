import { Icon } from '@/components/Icon'
import { SectionHead } from '@/components/SectionHead'
import { getSectionHref } from '@/helpers/getSectionHref'
import { SECTION_ID } from '@/constants/site'

import './Steps.scss'

const STEPS = [
  { title: 'Заявка', text: 'Звоните или отправляете форму.' },
  { title: 'Замер', text: 'Приезжаю или консультирую дистанционно.' },
  { title: 'Расчёт', text: 'Предлагаю модель и считаю стоимость.' },
  { title: 'Монтаж', text: 'Устанавливаю, запускаю и показываю, как пользоваться.' },
]

export const Steps = () => (
  <section className="section" id={SECTION_ID.steps}>
    <SectionHead title="Как проходит заказ" />
    <ol className="steps">
      {STEPS.map(({ title, text }) => (
        <li className="steps__item" key={title}>
          <div>
            <h3>{title}</h3>
            <p className="steps__text">{text}</p>
          </div>
        </li>
      ))}
    </ol>
    <a className="button steps__button" href={getSectionHref(SECTION_ID.picker)}>
      Подобрать кондиционер
      <Icon name="arrow" />
    </a>
  </section>
)
