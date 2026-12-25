import type { MetadataRoute } from 'next'

import { IS_SITE_PUBLIC, SITE_URL } from '@/constants/site'

const robots = (): MetadataRoute.Robots =>
  IS_SITE_PUBLIC
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}/sitemap.xml` }
    : { rules: { userAgent: '*', disallow: '/' } }

export default robots
