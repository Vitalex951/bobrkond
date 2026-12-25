'use client'

import classNames from 'classnames'
import { useState } from 'react'
import type { StaticImageData } from 'next/image'

import { PhotoButton } from '@/components/PhotoButton'
import { PhotoViewer } from '@/components/PhotoViewer'
import { SectionHead } from '@/components/SectionHead'
import breezerRoom from '@/assets/images/breezer-room.jpg'
import conditionerOutside from '@/assets/images/review-conditioner-outside.jpg'
import conditionerRoom from '@/assets/images/review-conditioner.jpg'

import './Reviews.scss'

const PHOTO_SIZES = '(max-width: 820px) 100vw, 620px'

// На сайт попадают только отзывы, текст которых подтвердил сам клиент
const REVIEWS = [
  {
    isConfirmed: true,
    name: 'Виталий',
    job: 'Установка кондиционера',
    text: 'Александр поставил нам кондиционер: один блок в комнате, второй на улице, на прочной подставке. Всё прошло гладко, установка великолепная. Обращаемся не первый раз и снова довольны.',
    photos: [
      { src: conditionerRoom, alt: 'Кондиционер на стене в комнате' },
      { src: conditionerOutside, alt: 'Наружный блок на подставке у стены дома' },
    ],
  },
  {
    isConfirmed: true,
    name: 'Виктория',
    job: 'Установка бризера',
    text: 'Заказывали бризер, чтобы в комнате был свежий воздух и при закрытых окнах. Мастер отличный, сделал всё аккуратно и без лишних хлопот для нас. Уже обращались к нему раньше и обратимся ещё.',
    photos: [{ src: breezerRoom, alt: 'Бризер на стене в комнате' }],
  },
]

const CONFIRMED_REVIEWS = REVIEWS.filter(({ isConfirmed }) => isConfirmed)

// Фото всех отзывов листаются подряд
const REVIEW_PHOTOS = CONFIRMED_REVIEWS.flatMap(({ name, job, photos }) =>
  photos.map(({ src, alt }) => ({ src, alt, title: name, text: job })),
)

export const Reviews = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const openPhoto = (openedSrc: StaticImageData) =>
    setOpenIndex(REVIEW_PHOTOS.findIndex(({ src }) => src === openedSrc))
  const closeViewer = () => setOpenIndex(null)

  return CONFIRMED_REVIEWS.length > 0 && (
    <section className="section">
      <SectionHead title="Отзывы" />
      <div className="reviews">
        {CONFIRMED_REVIEWS.map(({ name, job, text, photos }) => (
          <article className="reviews__item" key={name}>
            <div className="reviews__photos">
              {photos.map(({ src, alt }) => (
                <PhotoButton
                  className={classNames('reviews__photo', { 'reviews__photo--wide': photos.length === 1 })}
                  key={alt}
                  src={src}
                  alt={alt}
                  sizes={PHOTO_SIZES}
                  onClick={() => openPhoto(src)}
                />
              ))}
            </div>
            <div className="reviews__body">
              <h3>{name}</h3>
              <p className="reviews__job">{job}</p>
              <p className="reviews__text">{text}</p>
            </div>
          </article>
        ))}
      </div>
      {openIndex !== null && <PhotoViewer photos={REVIEW_PHOTOS} startIndex={openIndex} onClose={closeViewer} />}
    </section>
  )
}
