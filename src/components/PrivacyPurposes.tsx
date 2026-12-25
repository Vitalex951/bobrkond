import { PRIVACY_PURPOSE_LABEL } from '@/constants/privacy'
import type { TPrivacyPurpose } from '@/constants/privacy'

import './PrivacyPurposes.scss'

type TPrivacyPurposes = {
  purposes: TPrivacyPurpose[]
}

const COLUMNS = Object.keys(PRIVACY_PURPOSE_LABEL) as (keyof TPrivacyPurpose)[]

export const PrivacyPurposes = ({ purposes }: TPrivacyPurposes) => (
  <table className="privacy-purposes">
    <thead className="privacy-purposes__head">
      <tr>
        {COLUMNS.map((column) => (
          <th className="privacy-purposes__cell" key={column} scope="col">
            {PRIVACY_PURPOSE_LABEL[column]}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {purposes.map((purpose) => (
        <tr className="privacy-purposes__row" key={purpose.purpose}>
          {COLUMNS.map((column) => (
            <td className="privacy-purposes__cell" key={column} data-label={PRIVACY_PURPOSE_LABEL[column]}>
              {purpose[column]}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)
