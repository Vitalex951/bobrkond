export const PLACES = [
  {
    value: 'room',
    title: 'Одна комната',
    photo: 'https://images.unsplash.com/photo-1724582586529-62622e50c0b3?auto=format&fit=crop&w=2000&q=80',
  },
  {
    value: 'flat',
    title: 'Несколько комнат',
    photo: 'https://images.unsplash.com/photo-1761679296910-0a0078baa1ea?auto=format&fit=crop&w=2000&q=80',
  },
  {
    value: 'business',
    title: 'Офис или кафе',
    photo: 'https://images.unsplash.com/photo-1770739538932-433941c1267e?auto=format&fit=crop&w=2000&q=80',
  },
]

export const AREAS = [
  { value: '20', title: 'до 20 м²', description: 'до 20 м²' },
  { value: '25', title: 'до 25 м²', description: 'до 25 м²' },
  { value: '35', title: 'до 35 м²', description: 'до 35 м²' },
  { value: '50', title: 'до 50 м²', description: 'до 50 м²' },
  { value: '70', title: 'до 70 м²', description: 'до 70 м²' },
  { value: 'more', title: 'Больше', description: 'больше 70 м²' },
]

export const [DEFAULT_PLACE] = PLACES
export const [DEFAULT_AREA] = AREAS

export type TPlace = (typeof PLACES)[number]
export type TArea = (typeof AREAS)[number]
