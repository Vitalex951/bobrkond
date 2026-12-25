import Image from 'next/image'

import { Icon } from '@/components/Icon'
import type { TIcon } from '@/components/Icon'
import masterPhoto from '@/assets/images/master-work.jpg'

import './Master.scss'

type TAdvantage = {
  icon: TIcon['name']
  title: string
  text: string
}

const PHOTO_SIZES = '(max-width: 820px) 100vw, 460px'

const ADVANTAGES: TAdvantage[] = [
  { icon: 'clock', title: 'Приезжаю в назначенный час', text: 'День и время известны заранее.' },
  { icon: 'tool', title: 'Всё нужное везу с собой', text: 'Вам не придётся искать материалы и инструмент.' },
  { icon: 'shield', title: 'Даю официальную гарантию', text: 'Она действует и на оборудование, и на монтаж.' },
]

export const Master = () => (
  <section className="section master">
    <div className="master__photo">
      <Image src={masterPhoto} alt="Александр режет трубу во время монтажа" sizes={PHOTO_SIZES} />
    </div>
    <div>
      <h2>Аккуратный монтаж точно в срок</h2>
      <ul className="master__list">
        {ADVANTAGES.map(({ icon, title, text }) => (
          <li className="master__item" key={title}>
            <Icon name={icon} />
            <div>
              <h3>{title}</h3>
              <p className="master__text">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
)
