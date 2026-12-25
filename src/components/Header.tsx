'use client'

import classNames from 'classnames'
import { useEffect, useRef, useState } from 'react'

import { Icon } from '@/components/Icon'
import { Logo } from '@/components/Logo'
import { getSectionHref } from '@/helpers/getSectionHref'
import { CONTACTS, SECTION_ID } from '@/constants/site'

import './Header.scss'

const MENU_ID = 'site-menu'
const MENU_CLOSE_KEY = 'Escape'
// Случайный сдвиг пальца при нажатии не должен закрывать меню
const MENU_CLOSE_SCROLL_DISTANCE = 10
// Выше этой прокрутки шапка прозрачная и лежит прямо на фото
const SOLID_HEADER_SCROLL = 40

const MENU_LINKS = [
  { sectionId: SECTION_ID.services, title: 'Услуги' },
  { sectionId: SECTION_ID.works, title: 'Работы' },
  { sectionId: SECTION_ID.steps, title: 'Как заказать' },
  { sectionId: SECTION_ID.faq, title: 'Вопросы' },
  { sectionId: SECTION_ID.contacts, title: 'Контакты' },
]

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useRef<HTMLElement | null>(null)
  const toggleRef = useRef<HTMLButtonElement | null>(null)

  const closeMenu = () => setIsMenuOpen(false)
  const toggleMenu = () => setIsMenuOpen((isOpen) => !isOpen)

  useEffect(() => {
    const updateIsScrolled = () => setIsScrolled(window.scrollY > SOLID_HEADER_SCROLL)

    updateIsScrolled()
    document.addEventListener('scroll', updateIsScrolled, { passive: true })

    return () => document.removeEventListener('scroll', updateIsScrolled)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) {
      return
    }

    const closeOnOutsideClick = ({ target }: MouseEvent) => {
      if (!headerRef.current?.contains(target as Node)) {
        setIsMenuOpen(false)
      }
    }

    const closeOnKey = ({ key }: KeyboardEvent) => {
      if (key === MENU_CLOSE_KEY) {
        setIsMenuOpen(false)
        toggleRef.current?.focus()
      }
    }

    const openedAtScroll = window.scrollY

    const closeOnScroll = () => {
      if (Math.abs(window.scrollY - openedAtScroll) > MENU_CLOSE_SCROLL_DISTANCE) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('click', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnKey)
    document.addEventListener('scroll', closeOnScroll, { passive: true })

    return () => {
      document.removeEventListener('click', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnKey)
      document.removeEventListener('scroll', closeOnScroll)
    }
  }, [isMenuOpen])

  return (
    <header
      className={classNames('header', { 'header--open': isMenuOpen, 'header--solid': isScrolled || isMenuOpen })}
      ref={headerRef}
    >
      <a href={getSectionHref(SECTION_ID.top)} onClick={closeMenu}>
        <Logo />
      </a>
      <nav className="header__nav" id={MENU_ID} aria-label="Разделы">
        {MENU_LINKS.map(({ sectionId, title }) => (
          <a className="header__link" key={sectionId} href={getSectionHref(sectionId)} onClick={closeMenu}>
            {title}
          </a>
        ))}
        <a className="header__link header__link--phone" href={CONTACTS.phoneHref} onClick={closeMenu}>
          {CONTACTS.phone}
        </a>
      </nav>
      <a className="header__phone" href={CONTACTS.phoneHref} aria-label={`Позвонить: ${CONTACTS.phone}`}>
        <Icon name="phone" />
        <span className="header__number">{CONTACTS.phone}</span>
      </a>
      <button
        className="header__toggle"
        ref={toggleRef}
        type="button"
        aria-label="Меню"
        aria-expanded={isMenuOpen}
        aria-controls={MENU_ID}
        onClick={toggleMenu}
      >
        <Icon name={isMenuOpen ? 'plus' : 'menu'} />
      </button>
    </header>
  )
}
