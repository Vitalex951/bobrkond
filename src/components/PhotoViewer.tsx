'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent, TouchEvent } from 'react'
import Image from 'next/image'
import type { StaticImageData } from 'next/image'

import { Icon } from '@/components/Icon'

import './PhotoViewer.scss'

export type TViewerPhoto = {
  src: StaticImageData
  alt: string
  title: string
  text?: string
  videoHref?: string
}

type TPhotoViewer = {
  photos: TViewerPhoto[]
  startIndex: number
  onClose: () => void
}

const PREVIOUS_STEP = -1
const NEXT_STEP = 1
const PREVIOUS_KEY = 'ArrowLeft'
const NEXT_KEY = 'ArrowRight'
// Более короткое движение пальца считаем случайным
const SWIPE_DISTANCE = 50
// Нажатие мимо этих элементов закрывает просмотр
const CONTENT_SELECTOR = 'img, button, a, p'

const checkIsPageZoomed = () => (window.visualViewport?.scale ?? 1) > 1

export const PhotoViewer = ({ photos, startIndex, onClose }: TPhotoViewer) => {
  const [photoIndex, setPhotoIndex] = useState(startIndex)
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const { length: photosCount } = photos
  const { src, alt, title, text, videoHref } = photos[photoIndex]

  const showPhoto = useCallback(
    (step: number) => setPhotoIndex((index) => (index + step + photosCount) % photosCount),
    [photosCount],
  )
  const showPrevious = () => showPhoto(PREVIOUS_STEP)
  const showNext = () => showPhoto(NEXT_STEP)
  const closeViewer = () => dialogRef.current?.close()

  useEffect(() => {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal()
    }
  }, [])

  useEffect(() => {
    const switchOnKey = ({ key }: KeyboardEvent) => {
      if (key === PREVIOUS_KEY || key === NEXT_KEY) {
        showPhoto(key === NEXT_KEY ? NEXT_STEP : PREVIOUS_STEP)
      }
    }

    document.addEventListener('keydown', switchOnKey)

    return () => document.removeEventListener('keydown', switchOnKey)
  }, [showPhoto])

  const closeOnOutsideClick = ({ target }: MouseEvent) => {
    if (!(target as Element).closest(CONTENT_SELECTOR)) {
      closeViewer()
    }
  }

  // Когда фото приближено двумя пальцами, движение пальца двигает фото, а не листает
  const startSwipe = ({ touches }: TouchEvent) => {
    const { clientX, clientY } = touches[0]

    touchStartRef.current = touches.length > 1 || checkIsPageZoomed() ? null : { x: clientX, y: clientY }
  }

  const finishSwipe = ({ changedTouches }: TouchEvent) => {
    if (!touchStartRef.current) {
      return
    }

    const { x, y } = touchStartRef.current
    const { clientX, clientY } = changedTouches[0]
    const shift = clientX - x

    touchStartRef.current = null

    if (Math.abs(shift) > SWIPE_DISTANCE && Math.abs(shift) > Math.abs(clientY - y)) {
      showPhoto(shift < 0 ? NEXT_STEP : PREVIOUS_STEP)
    }
  }

  return (
    <dialog
      className="photo-viewer"
      ref={dialogRef}
      aria-label="Просмотр фото"
      onClose={onClose}
      onClick={closeOnOutsideClick}
      onTouchStart={startSwipe}
      onTouchEnd={finishSwipe}
    >
      <div className="photo-viewer__stage">
        <Image className="photo-viewer__photo" key={photoIndex} src={src} alt={alt} loading="eager" unoptimized />
      </div>
      <div className="photo-viewer__footer" aria-live="polite">
        <div>
          <p className="photo-viewer__title">{title}</p>
          {text && <p className="photo-viewer__text">{text}</p>}
          <p className="photo-viewer__text">{`${photoIndex + 1} из ${photosCount}`}</p>
        </div>
        {videoHref && (
          <a className="button button--glass photo-viewer__video" href={videoHref} target="_blank" rel="noopener">
            <Icon name="play" />
            Смотреть видео в Инстаграме
          </a>
        )}
      </div>
      <button
        className="photo-viewer__button photo-viewer__button--previous"
        type="button"
        aria-label="Предыдущее фото"
        onClick={showPrevious}
      >
        <Icon name="arrow" />
      </button>
      <button
        className="photo-viewer__button photo-viewer__button--next"
        type="button"
        aria-label="Следующее фото"
        onClick={showNext}
      >
        <Icon name="arrow" />
      </button>
      <button
        className="photo-viewer__button photo-viewer__button--close"
        type="button"
        aria-label="Закрыть"
        onClick={closeViewer}
      >
        <Icon name="close" />
      </button>
    </dialog>
  )
}
