import type { Metadata } from 'next'

import { BusinessSchema } from '@/components/BusinessSchema'
import { Contacts } from '@/components/Contacts'
import { Coverage } from '@/components/Coverage'
import { Faq } from '@/components/Faq'
import { Hero } from '@/components/Hero'
import { Master } from '@/components/Master'
import { RequestProvider } from '@/components/RequestProvider'
import { Reviews } from '@/components/Reviews'
import { Services } from '@/components/Services'
import { Steps } from '@/components/Steps'
import { Works } from '@/components/Works'
import { SECTION_ID } from '@/constants/site'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

const HomePage = () => (
  <main id={SECTION_ID.top}>
    <BusinessSchema />
    <RequestProvider>
      <Hero />
      <Services />
      <Master />
      <Works />
      <Steps />
      <Coverage />
      <Reviews />
      <Faq />
      <Contacts />
    </RequestProvider>
  </main>
)

export default HomePage
