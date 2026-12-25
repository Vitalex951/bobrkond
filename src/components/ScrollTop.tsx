'use client'

import classNames from 'classnames'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import { Icon } from '@/components/Icon'
import beaver from '@/assets/images/logo-mark.png'

import './ScrollTop.scss'

// Плавность прокрутки задана в стилях страницы
const scrollToTop = () => window.scrollTo({ top: 0 })

export const ScrollTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const updateIsVisible = () => setIsVisible(window.scrollY > window.innerHeight)

    updateIsVisible()
    document.addEventListener('scroll', updateIsVisible, { passive: true })

    return () => document.removeEventListener('scroll', updateIsVisible)
  }, [])

  return (
    <button
      className={classNames('scroll-top', { 'scroll-top--visible': isVisible })}
      type="button"
      aria-label="Наверх"
      onClick={scrollToTop}
    >
      <Image className="scroll-top__beaver" src={beaver} alt="" sizes="28px" />
      <span className="scroll-top__unit">
        <Icon name="up" />
      </span>
      <span className="scroll-top__air" />
    </button>
  )
}
