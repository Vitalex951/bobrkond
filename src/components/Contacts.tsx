import Image from 'next/image'

import { Icon } from '@/components/Icon'
import { RequestForm } from '@/components/RequestForm'
import { CONTACTS, SECTION_ID } from '@/constants/site'

import './Contacts.scss'

const BACKGROUND_PHOTO =
  'https://images.unsplash.com/photo-1541194577687-8c63bf9e7ee3?auto=format&fit=crop&w=2000&q=80'

export const Contacts = () => (
  <section className="contacts" id={SECTION_ID.contacts}>
    <div className="contacts__photo" aria-hidden="true">
      <Image src={BACKGROUND_PHOTO} alt="" fill sizes="100vw" />
    </div>
    <div className="contacts__layout">
      <div>
        <h2>Получите расчёт для своего помещения</h2>
        <a className="contacts__phone" href={CONTACTS.phoneHref}>
          {CONTACTS.phone}
        </a>
        <a className="contacts__mail" href={CONTACTS.emailHref}>
          <Icon name="mail" />
          {CONTACTS.email}
        </a>
      </div>
      <RequestForm />
    </div>
  </section>
)
