'use client'

import { createContext, useContext, useMemo, useRef, useState } from 'react'
import type { ReactNode, RefObject } from 'react'

import { getPlaceDescription } from '@/helpers/getPlaceDescription'
import { DEFAULT_AREA, DEFAULT_PLACE } from '@/constants/picker'

type TRequestContext = {
  placeDescription: string
  setPlaceDescription: (description: string) => void
  nameInputRef: RefObject<HTMLInputElement | null>
}

type TRequestProvider = {
  children: ReactNode
}

const DEFAULT_DESCRIPTION = getPlaceDescription(DEFAULT_PLACE, DEFAULT_AREA)

const RequestContext = createContext<TRequestContext | null>(null)

export const RequestProvider = ({ children }: TRequestProvider) => {
  const [placeDescription, setPlaceDescription] = useState(DEFAULT_DESCRIPTION)
  const nameInputRef = useRef<HTMLInputElement | null>(null)
  const request = useMemo(() => ({ placeDescription, setPlaceDescription, nameInputRef }), [placeDescription])

  return <RequestContext value={request}>{children}</RequestContext>
}

export const useRequest = () => {
  const request = useContext(RequestContext)

  if (!request) {
    throw new Error('useRequest must be used inside RequestProvider')
  }

  return request
}
