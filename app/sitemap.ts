import type { MetadataRoute } from 'next';

import { SITE_URL } from '@/lib/site';

/** One page. `/capstone` and `/services` redirect here, see next.config.ts. */
export default function sitemap(): MetadataRoute.Sitemap {
    return [{ url: `${SITE_URL}/` }];
}
