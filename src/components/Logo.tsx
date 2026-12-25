import classNames from 'classnames'
import Image from 'next/image'

import { BRAND } from '@/constants/site'
import logoMark from '@/assets/images/logo-mark.png'

import './Logo.scss'

type TLogo = {
  isLarge?: boolean
}

export const Logo = ({ isLarge = false }: TLogo) => (
  <span className={classNames('logo', { 'logo--large': isLarge })}>
    <Image className="logo__image" src={logoMark} alt="" sizes="110px" loading="eager" />
    <span>
      <span className="logo__name">
        {BRAND.nameStart}
        <span className="logo__accent">{BRAND.nameEnd}</span>
      </span>
      {isLarge && <span className="logo__tagline">{BRAND.tagline}</span>}
    </span>
  </span>
)
