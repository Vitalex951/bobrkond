import Link from 'next/link'

import { Logo } from '@/components/Logo'
import { LEGAL, PRIVACY_PATH } from '@/constants/site'

import './Footer.scss'

export const Footer = () => (
  <footer className="footer">
    <Logo isLarge />
    <Link className="footer__link" href={PRIVACY_PATH}>
      Политика обработки персональных данных
    </Link>
    <address className="footer__legal">
      {LEGAL.owner}
      <br />
      УНП {LEGAL.taxNumber}
      <br />
      г.&nbsp;{LEGAL.city}, {LEGAL.street}
    </address>
  </footer>
)
