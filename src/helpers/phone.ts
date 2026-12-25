const PHONE_COUNTRY_CODE = '375'
const PHONE_LOCAL_LENGTH = 9
const PHONE_GROUPS = /^(\d{1,2})(\d{1,3})?(\d{1,2})?(\d{1,2})?$/
const REPEATED_CODE = /^(?:375|80)+/
const NOT_DIGITS = /\D/g

export const PHONE_PREFIX = '+375 '
export const PHONE_PATTERN = '\\+375 \\d{2} \\d{3}-\\d{2}-\\d{2}'

const PHONE_FORMAT = new RegExp(`^${PHONE_PATTERN}$`)

export const getDigits = (text: string) => text.replace(NOT_DIGITS, '')

export const getLocalDigits = (value: string) => {
  const digits = getDigits(value)
  const isPrefixErased = value.startsWith('+') && PHONE_COUNTRY_CODE.startsWith(digits)

  return isPrefixErased ? '' : digits.replace(REPEATED_CODE, '').slice(0, PHONE_LOCAL_LENGTH)
}

export const formatPhone = (value: string) => {
  const [, code, ...groups] = getLocalDigits(value).match(PHONE_GROUPS) ?? []
  const number = groups.filter(Boolean).join('-')

  return PHONE_PREFIX + [code, number].filter(Boolean).join(' ')
}

export const checkIsPhoneValid = (phone: string) => PHONE_FORMAT.test(phone)
