import classNames from 'classnames'
import Image from 'next/image'

import { SectionHead } from '@/components/SectionHead'
import { SECTION_ID } from '@/constants/site'
import breezerPhoto from '@/assets/images/card-breezer.jpg'
import choicePhoto from '@/assets/images/card-choice.jpg'
import servicePhoto from '@/assets/images/card-service.jpg'
import installPhoto from '@/assets/images/install-master.jpg'

import './Services.scss'

const PHOTO_SIZES = '(max-width: 820px) 100vw, 720px'

const SERVICES = [
  {
    title: 'Установка',
    text: 'Монтирую внутренний и наружный блоки, прокладываю трассу, запускаю и проверяю.',
    photo: installPhoto,
    alt: 'Мастер подключает наружный блок кондиционера',
    align: 'right',
  },
  {
    title: 'Подбор и продажа',
    text: 'Предложу модель под площадь, окна и бюджет.',
    photo: choicePhoto,
    alt: 'Кондиционер на стене с деревянными рейками',
    align: 'top',
    isWide: true,
  },
  {
    title: 'Обслуживание',
    text: 'Чистка и проверка, чтобы кондиционер работал тихо и без запаха.',
    photo: servicePhoto,
    alt: 'Проверка давления в наружном блоке манометрами',
    isWide: true,
  },
  {
    title: 'Бризеры',
    text: 'Свежий воздух с улицы при закрытых окнах. Продаю и устанавливаю.',
    photo: breezerPhoto,
    alt: 'Белый бризер на стене рядом с растением и шторой',
    align: 'top',
  },
]

export const Services = () => (
  <section className="section" id={SECTION_ID.services}>
    <SectionHead
      title="От выбора до обслуживания"
      lead="Можно заказать всё сразу или только то, что нужно сейчас."
    />
    <div className="services">
      {SERVICES.map(({ title, text, photo, alt, align, isWide = false }) => (
        <article className={classNames('services__card', { 'services__card--wide': isWide })} key={title}>
          <div className={classNames('services__photo', { [`services__photo--${align}`]: align })}>
            <Image src={photo} alt={alt} sizes={PHOTO_SIZES} />
          </div>
          <div>
            <h3 className="services__title">{title}</h3>
            <p className="services__text">{text}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
)
