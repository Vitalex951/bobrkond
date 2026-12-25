import classNames from 'classnames'

import { CITIES, LABEL_SHIFT, MAIN_CITY } from '@/constants/cities'

import './RegionMap.scss'

const VIEW_BOX = '60 490 1130 750'
const CITY_RADIUS = 6
const PULSE_RADIUS = 26
const MAIN_LABEL_SHIFT_Y = 13
const PIN_PATH =
  'M0 0C-14 -21 -24 -34 -24 -49A24 24 0 0 1 24 -49C24 -34 14 -21 0 0zM0 -58A9 9 0 1 0 0 -40A9 9 0 1 0 0 -58z'

export const RegionMap = () => (
  <svg
    className="map"
    viewBox={VIEW_BOX}
    role="img"
    aria-label="Карта Могилёвской области. Мастер работает в Бобруйске и выезжает во все районы"
  >
    <use className="map__area" href="/icons.svg#map-area" />
    {CITIES.map(({ name, x, y, side, labelShiftX = 0, isMinor = false }) => (
      <g className={classNames('map__city', { 'map__city--minor': isMinor })} key={name}>
        <circle cx={x} cy={y} r={CITY_RADIUS} />
        <text
          className={`map__label--${side}`}
          x={x + LABEL_SHIFT[side].x + labelShiftX}
          y={y + LABEL_SHIFT[side].y}
        >
          {name}
        </text>
      </g>
    ))}
    <g className="map__city map__city--main" transform={`translate(${MAIN_CITY.x} ${MAIN_CITY.y})`}>
      <circle className="map__pulse" r={PULSE_RADIUS} />
      <path className="map__pin" fillRule="evenodd" d={PIN_PATH} />
      <text className="map__label--below" y={MAIN_LABEL_SHIFT_Y}>
        {MAIN_CITY.name}
      </text>
    </g>
  </svg>
)
