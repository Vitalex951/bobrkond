type TIconName =
  | 'arrow'
  | 'up'
  | 'phone'
  | 'menu'
  | 'plus'
  | 'clock'
  | 'tool'
  | 'shield'
  | 'play'
  | 'zoom'
  | 'close'
  | 'mail'
  | 'instagram'
  | 'whatsapp'
  | 'viber'
  | 'telegram'

export type TIcon = {
  name: TIconName
  className?: string
}

export const Icon = ({ name, className = 'icon' }: TIcon) => (
  <svg className={className} aria-hidden="true">
    <use href={`/icons.svg#icon-${name}`} />
  </svg>
)
