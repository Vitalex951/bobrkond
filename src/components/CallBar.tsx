import { getSectionHref } from '@/helpers/getSectionHref'
import { CONTACTS, SECTION_ID } from '@/constants/site'

import './CallBar.scss'

export const CallBar = () => (
  <nav className="call-bar" aria-label="Быстрая связь">
    <a className="button" href={CONTACTS.phoneHref}>
      Позвонить
    </a>
    <a className="button button--glass" href={getSectionHref(SECTION_ID.contacts)}>
      Заявка
    </a>
  </nav>
)
