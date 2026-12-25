import type { SyntheticEvent } from 'react'

import { PHONE_PATTERN, PHONE_PREFIX, formatPhone, getDigits, getLocalDigits } from '@/helpers/phone'

type TPhoneInput = {
  id: string
  name: string
}

type TInputEvent = SyntheticEvent<HTMLInputElement>

const moveCaret = (input: HTMLInputElement, position: number) => input.setSelectionRange(position, position)

const startPhone = ({ currentTarget }: TInputEvent) => {
  currentTarget.value = formatPhone(currentTarget.value)
  moveCaret(currentTarget, currentTarget.value.length)
}

const keepCaretAfterPrefix = ({ currentTarget }: TInputEvent) => {
  const { selectionStart, selectionEnd, value } = currentTarget

  if (selectionStart === selectionEnd && Number(selectionStart) < PHONE_PREFIX.length) {
    moveCaret(currentTarget, value.length)
  }
}

const updatePhone = ({ currentTarget }: TInputEvent) => {
  const { selectionStart, value } = currentTarget
  const digitsAfterCaret = getDigits(value.slice(selectionStart ?? value.length)).length
  const formattedPhone = formatPhone(value)
  let caret = formattedPhone.length

  while (caret > PHONE_PREFIX.length && getDigits(formattedPhone.slice(caret)).length < digitsAfterCaret) {
    caret -= 1
  }

  currentTarget.value = formattedPhone
  moveCaret(currentTarget, caret)
}

const clearEmptyPhone = ({ currentTarget }: TInputEvent) => {
  if (!getLocalDigits(currentTarget.value)) {
    currentTarget.value = ''
  }
}

export const PhoneInput = ({ id, name }: TPhoneInput) => (
  <input
    className="form__input"
    id={id}
    name={name}
    type="tel"
    autoComplete="tel"
    placeholder={PHONE_PREFIX.trim()}
    pattern={PHONE_PATTERN}
    title="Введите код и номер: 9 цифр после +375"
    required
    onFocus={startPhone}
    onClick={keepCaretAfterPrefix}
    onInput={updatePhone}
    onBlur={clearEmptyPhone}
  />
)
