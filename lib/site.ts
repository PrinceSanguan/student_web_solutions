/** Site-wide constants. */

/**
 * Canonical origin, used by the metadata, the sitemap and robots.txt.
 *
 * Fixed on purpose. It used to come from `NEXT_PUBLIC_SITE_URL`, and the live
 * site published `http://localhost:3000` because that variable was wrong at build.
 */
export const SITE_URL = 'https://www.studentwebsolutions.com';

export const SITE_NAME = 'Student Web Solutions';

/** The Student Web Solutions page, not a personal profile. */
export const FACEBOOK_URL = 'https://www.facebook.com/studentwebsolutions/';
export const TIKTOK_URL = 'https://www.tiktok.com/@studentwebsolutions';
export const GITHUB_URL = 'https://github.com/PrinceSanguan';

export const MARK_PATH = '/assets/images/sws-mark.png';

/** The picture Facebook and Messenger show when someone shares the link. 1200x630. */
export const SHARE_PATH = '/assets/images/sws-share.jpg';
