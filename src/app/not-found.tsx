import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Icon } from '@/components/Icon'
import { BRAND, CONTACTS, HOME_PATH } from '@/constants/site'
import logoMark from '@/assets/images/logo-mark.png'

import './not-found.scss'

const TITLE = 'Такой страницы нет'

export const metadata: Metadata = {
  title: `${TITLE} | ${BRAND.name}`,
}

const NotFoundPage = () => (
  <main className="not-found">
    <Image className="not-found__mascot" src={logoMark} alt="" sizes="220px" priority />
    <h1 className="not-found__title">{TITLE}</h1>
    <p className="not-found__text">Возможно, ссылка устарела или в адресе опечатка.</p>
    <div className="not-found__actions">
      <Link className="button" href={HOME_PATH}>
        На главную
        <Icon name="arrow" />
      </Link>
      <a className="button button--glass" href={CONTACTS.phoneHref}>
        Позвонить
        <Icon name="phone" />
      </a>
    </div>
  </main>
)

export default NotFoundPage
