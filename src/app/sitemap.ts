import type { MetadataRoute } from 'next'

import { PRIVACY_PATH, SITE_URL } from '@/constants/site'

const sitemap = (): MetadataRoute.Sitemap => [{ url: SITE_URL }, { url: `${SITE_URL}${PRIVACY_PATH}` }]

export default sitemap
