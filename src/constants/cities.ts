type TLabelSide = 'above' | 'below' | 'left' | 'right'

type TCity = {
  name: string
  x: number
  y: number
  side: TLabelSide
  labelShiftX?: number
  isMinor?: boolean
}

export const MAIN_CITY = { name: 'Бобруйск', x: 336, y: 1037 }

export const CITIES: TCity[] = [
  { name: 'Круглое', x: 451, y: 586, side: 'below', isMinor: true },
  { name: 'Шклов', x: 580, y: 606, side: 'below' },
  { name: 'Горки', x: 752, y: 579, side: 'left', isMinor: true },
  { name: 'Дрибин', x: 779, y: 638, side: 'left', isMinor: true },
  { name: 'Мстиславль', x: 923, y: 676, side: 'left', isMinor: true },
  { name: 'Белыничи', x: 438, y: 699, side: 'below', isMinor: true },
  { name: 'Могилёв', x: 595, y: 730, side: 'below' },
  { name: 'Чаусы', x: 752, y: 766, side: 'below', isMinor: true },
  { name: 'Кричев', x: 920, y: 789, side: 'left' },
  { name: 'Климовичи', x: 980, y: 836, side: 'below' },
  { name: 'Чериков', x: 846, y: 854, side: 'left', isMinor: true },
  { name: 'Быхов', x: 577, y: 879, side: 'above' },
  { name: 'Славгород', x: 764, y: 906, side: 'left', isMinor: true },
  { name: 'Краснополье', x: 853, y: 944, side: 'above', labelShiftX: 11, isMinor: true },
  { name: 'Костюковичи', x: 1005, y: 941, side: 'below', isMinor: true },
  { name: 'Хотимск', x: 1127, y: 909, side: 'left', isMinor: true },
  { name: 'Кличев', x: 363, y: 901, side: 'right', isMinor: true },
  { name: 'Кировск', x: 398, y: 983, side: 'above', isMinor: true },
  { name: 'Осиповичи', x: 201, y: 980, side: 'below', isMinor: true },
  { name: 'Глуск', x: 210, y: 1151, side: 'above', labelShiftX: 15, isMinor: true },
]

export const LABEL_SHIFT: Record<TLabelSide, { x: number; y: number }> = {
  above: { x: 0, y: -14 },
  below: { x: 0, y: 14 },
  left: { x: -15, y: 0 },
  right: { x: 15, y: 0 },
}
