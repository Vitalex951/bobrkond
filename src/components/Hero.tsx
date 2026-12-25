'use client'

import classNames from 'classnames'
import { useState } from 'react'
import Image from 'next/image'

import { Picker } from '@/components/Picker'
import { useRequest } from '@/components/RequestProvider'
import { getPlaceDescription } from '@/helpers/getPlaceDescription'
import { DEFAULT_AREA, DEFAULT_PLACE, PLACES } from '@/constants/picker'
import type { TArea, TPlace } from '@/constants/picker'
import { CONTACTS } from '@/constants/site'
import masterAvatar from '@/assets/images/master-avatar.jpg'

import './Hero.scss'

const FACTS = [
  { title: 'Бесплатный замер', text: 'Бобруйск и район' },
  { title: 'Гарантия', text: 'На технику и на работу' },
  { title: 'Выезд по области', text: 'Могилёвская и Минская' },
]

export const Hero = () => {
  const [place, setPlace] = useState(DEFAULT_PLACE)
  const [area, setArea] = useState(DEFAULT_AREA)
  const { setPlaceDescription } = useRequest()

  const changePlace = (newPlace: TPlace) => {
    setPlace(newPlace)
    setPlaceDescription(getPlaceDescription(newPlace, area))
  }

  const changeArea = (newArea: TArea) => {
    setArea(newArea)
    setPlaceDescription(getPlaceDescription(place, newArea))
  }

  return (
    <section className="hero">
      <div className="hero__scene" aria-hidden="true">
        {PLACES.map(({ value, photo }) => (
          <Image
            className={classNames('hero__photo', { 'hero__photo--active': value === place.value })}
            key={value}
            src={photo}
            alt=""
            fill
            sizes="100vw"
            preload={value === DEFAULT_PLACE.value}
          />
        ))}
      </div>
      <div className="hero__layout">
        <div className="hero__content">
          <div className="hero__intro">
            <h1 className="hero__title">Кондиционеры в&nbsp;Бобруйске с&nbsp;установкой</h1>
            <p className="hero__lead">
              Подберу модель под вашу комнату, привезу и установлю. Потом возьму на обслуживание.
            </p>
            <a className="contact-person" href={CONTACTS.phoneHref}>
              <Image
                className="contact-person__photo"
                src={masterAvatar}
                alt="Александр, мастер Бобрконд"
                sizes="72px"
                loading="eager"
              />
              <span>
                <span className="contact-person__name">Мастер Александр</span>
                <span className="contact-person__text">Позвоните, помогу с выбором</span>
              </span>
            </a>
          </div>
          <ul className="facts">
            {FACTS.map(({ title, text }) => (
              <li key={title}>
                <p className="facts__title">{title}</p>
                <p className="facts__text">{text}</p>
              </li>
            ))}
          </ul>
        </div>
        <Picker place={place} area={area} onPlaceChange={changePlace} onAreaChange={changeArea} />
      </div>
    </section>
  )
}
