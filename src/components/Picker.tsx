import type { SubmitEvent } from 'react'

import { Icon } from '@/components/Icon'
import { PickerGroup } from '@/components/PickerGroup'
import { useRequest } from '@/components/RequestProvider'
import { AREAS, PLACES } from '@/constants/picker'
import type { TArea, TPlace } from '@/constants/picker'
import { SECTION_ID } from '@/constants/site'

import './Picker.scss'

type TPicker = {
  place: TPlace
  area: TArea
  onPlaceChange: (place: TPlace) => void
  onAreaChange: (area: TArea) => void
}

export const Picker = ({ place, area, onPlaceChange, onAreaChange }: TPicker) => {
  const { nameInputRef } = useRequest()

  const openRequestForm = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    document.getElementById(SECTION_ID.contacts)?.scrollIntoView()
    nameInputRef.current?.focus({ preventScroll: true })
  }

  return (
    <form className="picker" id={SECTION_ID.picker} onSubmit={openRequestForm}>
      <h2 className="picker__title">Подберите кондиционер</h2>
      <PickerGroup title="Где он нужен?" name="place" options={PLACES} selected={place} onChange={onPlaceChange} />
      <PickerGroup title="Какая площадь?" name="area" options={AREAS} selected={area} onChange={onAreaChange} />
      <p className="picker__hint">Не знаете точную площадь? Выберите примерно, остальное уточню по телефону.</p>
      <button className="button picker__button" type="submit">
        Получить расчёт
        <Icon name="arrow" />
      </button>
    </form>
  )
}
