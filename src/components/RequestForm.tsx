'use client'

import classNames from 'classnames'
import { useState } from 'react'
import type { ChangeEvent, InvalidEvent, SubmitEvent } from 'react'

import { Icon } from '@/components/Icon'
import { Messengers } from '@/components/Messengers'
import { PhoneInput } from '@/components/PhoneInput'
import { useRequest } from '@/components/RequestProvider'
import { postRequest } from '@/helpers/postRequest'
import { FIELD_MAX_LENGTH, REQUEST_FIELD } from '@/constants/request'
import { CONTACTS, PRIVACY_PATH } from '@/constants/site'

import './RequestForm.scss'

type TStatus = 'idle' | 'sending' | 'sent' | 'failed'

const FIELD_ID = {
  place: 'request-place',
  name: 'request-name',
  phone: 'request-phone',
  consent: 'request-consent',
}

const CONSENT_ERROR_ID = 'request-consent-error'

const STATUS_TEXT: Record<TStatus, string> = {
  idle: '',
  sending: 'Отправляю заявку…',
  sent: 'Заявка отправлена. Скоро перезвоню.',
  failed: `Не получилось отправить заявку. Позвоните: ${CONTACTS.phone}`,
}

export const RequestForm = () => {
  const [status, setStatus] = useState<TStatus>('idle')
  const [isConsentMissing, setIsConsentMissing] = useState(false)
  const { placeDescription, setPlaceDescription, nameInputRef } = useRequest()

  const changePlaceDescription = ({ target }: ChangeEvent<HTMLInputElement>) => setPlaceDescription(target.value)
  const hideConsentError = () => setIsConsentMissing(false)

  // Вместо маленькой подсказки браузера показываем свою, прямо под галочкой
  const showConsentError = (event: InvalidEvent<HTMLInputElement>) => {
    event.preventDefault()
    event.currentTarget.focus()
    setStatus('idle')
    setIsConsentMissing(true)
  }

  const sendRequest = async (event: SubmitEvent<HTMLFormElement>) => {
    const { currentTarget: form } = event

    event.preventDefault()
    setStatus('sending')

    try {
      await postRequest(new FormData(form))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <form className="form" onSubmit={sendRequest}>
      <label className="form__field" htmlFor={FIELD_ID.place}>
        Помещение
        <input
          className="form__input"
          id={FIELD_ID.place}
          name={REQUEST_FIELD.place}
          maxLength={FIELD_MAX_LENGTH.place}
          value={placeDescription}
          onChange={changePlaceDescription}
        />
      </label>
      <label className="form__field" htmlFor={FIELD_ID.name}>
        Имя
        <input
          className="form__input"
          ref={nameInputRef}
          id={FIELD_ID.name}
          name={REQUEST_FIELD.name}
          maxLength={FIELD_MAX_LENGTH.name}
          autoComplete="name"
          required
        />
      </label>
      <label className="form__field" htmlFor={FIELD_ID.phone}>
        Телефон
        <PhoneInput id={FIELD_ID.phone} name={REQUEST_FIELD.phone} />
      </label>
      <input className="form__trap" name={REQUEST_FIELD.trap} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="form__consent" htmlFor={FIELD_ID.consent}>
        <input
          className={classNames('form__checkbox', { 'form__checkbox--invalid': isConsentMissing })}
          id={FIELD_ID.consent}
          name={REQUEST_FIELD.consent}
          type="checkbox"
          aria-invalid={isConsentMissing}
          aria-describedby={isConsentMissing ? CONSENT_ERROR_ID : undefined}
          onInvalid={showConsentError}
          onChange={hideConsentError}
          required
        />
        <span>
          Согласен на обработку персональных данных на условиях{' '}
          <a className="form__link" href={PRIVACY_PATH} target="_blank">
            политики
          </a>
          .
        </span>
      </label>
      {isConsentMissing && (
        <p className="form__error" id={CONSENT_ERROR_ID} role="alert">
          Поставьте галочку, чтобы отправить заявку
        </p>
      )}
      <button className="button" type="submit" disabled={status === 'sending'}>
        Отправить заявку
        <Icon name="arrow" />
      </button>
      <p className="form__status" role="status">
        {STATUS_TEXT[status]}
      </p>
      <Messengers />
    </form>
  )
}
