import type { TArea, TPlace } from '@/constants/picker'

export const getPlaceDescription = ({ title }: TPlace, { description }: TArea) => `${title}, ${description}`
