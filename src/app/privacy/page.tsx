import type { Metadata } from 'next'

import { PrivacyPurposes } from '@/components/PrivacyPurposes'
import { PRIVACY_REVISION, PRIVACY_SECTIONS, PRIVACY_TITLE } from '@/constants/privacy'
import { BRAND, PRIVACY_PATH } from '@/constants/site'

import './privacy.scss'

export const metadata: Metadata = {
  title: `${PRIVACY_TITLE} | ${BRAND.name}`,
  alternates: { canonical: PRIVACY_PATH },
}

const renderParagraph = (paragraph: string) => (
  <p className="privacy__text" key={paragraph}>
    {paragraph}
  </p>
)

const PrivacyPage = () => (
  <main className="privacy">
    <h1 className="privacy__title">{PRIVACY_TITLE}</h1>
    <p className="privacy__text">{PRIVACY_REVISION}</p>
    {PRIVACY_SECTIONS.map(({ title, paragraphs, items, purposes, notes }, index) => (
      <section className="privacy__section" key={title}>
        <h2 className="privacy__subtitle">
          {index + 1}. {title}
        </h2>
        {paragraphs.map(renderParagraph)}
        {items && (
          <ul className="privacy__list">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {purposes && <PrivacyPurposes purposes={purposes} />}
        {notes?.map(renderParagraph)}
      </section>
    ))}
  </main>
)

export default PrivacyPage
