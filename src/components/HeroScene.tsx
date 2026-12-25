'use client'

import classNames from 'classnames'
import { useEffect, useState } from 'react'
import Image from 'next/image'

import { DEFAULT_PLACE, PLACES } from '@/constants/picker'
import type { TPlace } from '@/constants/picker'

import './HeroScene.scss'

type THeroScene = {
  chosenPlace: TPlace | null
}

const SCENE_DURATION_MS = 6000
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export const HeroScene = ({ chosenPlace }: THeroScene) => {
  const [sceneIndex, setSceneIndex] = useState(0)
  const { value: activeValue } = chosenPlace ?? PLACES[sceneIndex]

  useEffect(() => {
    if (chosenPlace || window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      return
    }

    const sceneTimer = setInterval(() => setSceneIndex((index) => (index + 1) % PLACES.length), SCENE_DURATION_MS)

    return () => clearInterval(sceneTimer)
  }, [chosenPlace])

  return (
    <div className="hero-scene" aria-hidden="true">
      {PLACES.map(({ value, photo }) => (
        <Image
          className={classNames('hero-scene__photo', `hero-scene__photo--${value}`, {
            'hero-scene__photo--active': value === activeValue,
          })}
          key={value}
          src={photo}
          alt=""
          fill
          sizes="(max-width: 820px) 620px, 100vw"
          preload={value === DEFAULT_PLACE.value}
        />
      ))}
    </div>
  )
}
