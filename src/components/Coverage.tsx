import { RegionMap } from '@/components/RegionMap'

import './Coverage.scss'

export const Coverage = () => (
  <section className="section coverage">
    <div>
      <h2>Установлю в любом районе области</h2>
      <ul className="coverage__list">
        <li className="coverage__item coverage__item--main">
          <h3>Бобруйск и район</h3>
          <p className="coverage__text">Замер бесплатно.</p>
        </li>
        <li className="coverage__item">
          <h3>Могилёвская и Минская области</h3>
          <p className="coverage__text">Выезжаю на установку.</p>
        </li>
      </ul>
    </div>
    <RegionMap />
  </section>
)
