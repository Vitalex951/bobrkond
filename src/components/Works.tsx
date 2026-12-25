'use client'

import { useState } from 'react'

import { PhotoButton } from '@/components/PhotoButton'
import { PhotoViewer } from '@/components/PhotoViewer'
import { SectionHead } from '@/components/SectionHead'
import { CONTACTS, SECTION_ID } from '@/constants/site'
import facadeCover from '@/assets/images/facade-cover.jpg'
import flatAssembly from '@/assets/images/flat-assembly.jpg'
import flatFinished from '@/assets/images/flat-finished.jpg'
import flatPipes from '@/assets/images/flat-pipes.jpg'
import houseIndoor from '@/assets/images/house-indoor.jpg'
import houseOutdoor from '@/assets/images/house-outdoor.jpg'
import roofCloseup from '@/assets/images/roof-closeup.jpg'
import roofMounting from '@/assets/images/roof-mounting.jpg'

import './Works.scss'

const PHOTO_SIZES = '(max-width: 820px) 50vw, 300px'

const VIDEO_ID = {
  facade: 'DcSz7LtqaIY',
  roof: 'Dcbj_VOq-83',
  house: 'DawoVbXq3cM',
  winterFlat: 'DdoVGWTKp0z',
  flat: 'Dckt2V6Kelg',
}

const WORKS = [
  {
    title: 'Монтаж на вентилируемом фасаде',
    photo: facadeCover,
    alt: 'Мастер на стремянке закрепляет защитный короб на фасаде',
    videoId: VIDEO_ID.facade,
  },
  {
    title: 'Установка на крыше кафе «Изумруд»',
    photo: roofMounting,
    alt: 'Мастер устанавливает наружный блок на крыше',
    videoId: VIDEO_ID.roof,
  },
  {
    title: 'Частный дом, наружный блок',
    photo: houseOutdoor,
    alt: 'Мастер подключает наружный блок на стене частного дома',
    videoId: VIDEO_ID.house,
  },
  {
    title: 'Готовлю трубы к подключению',
    photo: flatPipes,
    alt: 'Мастер готовит трубы для подключения кондиционера',
    videoId: VIDEO_ID.winterFlat,
  },
  {
    title: 'Подключаю блок, кафе «Изумруд»',
    photo: roofCloseup,
    alt: 'Мастер подключает наружный блок на крыше',
    videoId: VIDEO_ID.roof,
  },
  {
    title: 'Частный дом, внутренний блок',
    photo: houseIndoor,
    alt: 'Мастер на стремянке собирает внутренний блок над кирпичной стеной',
    videoId: VIDEO_ID.house,
  },
  {
    title: 'Греет и в мороз до\u00A0−25\u00A0°C',
    photo: flatFinished,
    alt: 'Установленный кондиционер у окна со шторами',
    videoId: VIDEO_ID.winterFlat,
  },
  {
    title: 'Монтаж в квартире',
    photo: flatAssembly,
    alt: 'Мастер готовит внутренний блок к установке',
    videoId: VIDEO_ID.flat,
  },
]

const getVideoHref = (videoId: string) => `${CONTACTS.instagramProfileHref}reel/${videoId}/`

const WORK_PHOTOS = WORKS.map(({ title, photo, alt, videoId }) => ({
  src: photo,
  alt,
  title,
  videoHref: getVideoHref(videoId),
}))

export const Works = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const closeViewer = () => setOpenIndex(null)

  return (
    <section className="section" id={SECTION_ID.works}>
      <SectionHead title="Работы" lead="Кадры с настоящих объектов. Нажмите на любой, чтобы рассмотреть." />
      <div className="works">
        {WORK_PHOTOS.map(({ src, alt, title }, photoIndex) => (
          <PhotoButton
            className="works__item"
            key={title}
            src={src}
            alt={alt}
            sizes={PHOTO_SIZES}
            onClick={() => setOpenIndex(photoIndex)}
          >
            <span className="works__caption">{title}</span>
          </PhotoButton>
        ))}
      </div>
      {openIndex !== null && <PhotoViewer photos={WORK_PHOTOS} startIndex={openIndex} onClose={closeViewer} />}
    </section>
  )
}
