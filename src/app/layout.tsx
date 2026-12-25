import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import type { ReactNode } from 'react'

import { CallBar } from '@/components/CallBar'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { ScrollTop } from '@/components/ScrollTop'
import { BRAND, IS_SITE_PUBLIC, SEO, SITE_URL } from '@/constants/site'
import previewPhoto from '@/assets/images/card-choice.jpg'

import '@/styles/base.scss'

type TRootLayout = {
  children: ReactNode
}

const manrope = Manrope({ subsets: ['cyrillic', 'latin'], variable: '--font-manrope' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SEO.title,
  description: SEO.description,
  robots: { index: IS_SITE_PUBLIC, follow: IS_SITE_PUBLIC },
  openGraph: {
    type: 'website',
    locale: 'ru_BY',
    siteName: BRAND.name,
    title: SEO.title,
    description: SEO.description,
    images: [{ url: previewPhoto.src, width: previewPhoto.width, height: previewPhoto.height }],
  },
}

export const viewport: Viewport = {
  themeColor: '#0d141c',
}

const RootLayout = ({ children }: TRootLayout) => (
  <html className={manrope.variable} lang="ru" data-scroll-behavior="smooth">
    <body>
      <Header />
      {children}
      <Footer />
      <CallBar />
      <ScrollTop />
    </body>
  </html>
)

export default RootLayout
