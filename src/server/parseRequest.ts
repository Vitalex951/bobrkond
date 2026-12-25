import get from 'lodash/get'
import isString from 'lodash/isString'

import { checkIsPhoneValid } from '@/helpers/phone'
import { FIELD_MAX_LENGTH, REQUEST_FIELD } from '@/constants/request'

export type TClientRequest = {
  place: string
  name: string
  phone: string
}

const WHITESPACE = /\s+/g

const getText = (body: unknown, field: string) => {
  const value: unknown = get(body, field)

  return isString(value) ? value.replace(WHITESPACE, ' ').trim() : ''
}

export const checkIsSpam = (body: unknown) => Boolean(getText(body, REQUEST_FIELD.trap))

export const parseRequest = (body: unknown): TClientRequest | null => {
  const place = getText(body, REQUEST_FIELD.place).slice(0, FIELD_MAX_LENGTH.place)
  const name = getText(body, REQUEST_FIELD.name).slice(0, FIELD_MAX_LENGTH.name)
  const phone = getText(body, REQUEST_FIELD.phone)
  const hasConsent = Boolean(getText(body, REQUEST_FIELD.consent))
  const isRequestValid = name && hasConsent && checkIsPhoneValid(phone)

  return isRequestValid ? { place, name, phone } : null
}
