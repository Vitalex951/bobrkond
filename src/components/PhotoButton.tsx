import classNames from 'classnames'
import Image from 'next/image'
import type { StaticImageData } from 'next/image'
import type { ReactNode } from 'react'

import { Icon } from '@/components/Icon'

import './PhotoButton.scss'

type TPhotoButton = {
  src: StaticImageData
  alt: string
  sizes: string
  onClick: () => void
  className?: string
  children?: ReactNode
}

export const PhotoButton = ({ src, alt, sizes, onClick, className, children }: TPhotoButton) => (
  <button className={classNames('photo-button', className)} type="button" aria-haspopup="dialog" onClick={onClick}>
    <Image src={src} alt={alt} sizes={sizes} />
    <span className="photo-button__zoom">
      <Icon name="zoom" />
    </span>
    {children}
  </button>
)
