import { Icon } from '@/components/Icon'
import type { TIcon } from '@/components/Icon'
import { CONTACTS } from '@/constants/site'

import './Messengers.scss'

type TMessenger = {
  icon: TIcon['name']
  title: string
  href: string
  isApp?: boolean
}

const MESSENGERS: TMessenger[] = [
  { icon: 'telegram', title: 'Telegram', href: CONTACTS.telegramHref },
  { icon: 'whatsapp', title: 'WhatsApp', href: CONTACTS.whatsappHref },
  { icon: 'viber', title: 'Viber', href: CONTACTS.viberHref, isApp: true },
  { icon: 'instagram', title: 'Instagram', href: CONTACTS.instagramHref },
]

export const Messengers = () => (
  <div className="messengers">
    <p className="messengers__hint">Или напишите</p>
    <ul className="messengers__list">
      {MESSENGERS.map(({ icon, title, href, isApp = false }) => (
        <li key={icon}>
          <a
            className={`messengers__link messengers__link--${icon}`}
            href={href}
            target={isApp ? undefined : '_blank'}
            rel="noopener"
            aria-label={`Написать в ${title}`}
            title={title}
          >
            <Icon name={icon} className="messengers__icon" />
          </a>
        </li>
      ))}
    </ul>
  </div>
)
