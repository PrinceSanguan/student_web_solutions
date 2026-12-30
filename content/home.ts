/**
 * Everything the homepage lists. Edit here and redeploy; there is no CMS.
 *
 * Only list work that is ours. Client and employer sites do not belong here.
 */

export interface AppLink {
    label: string;
    href: string;
}

export interface App {
    name: string;
    /** One plain sentence. No tech stack. */
    line: string;
    /** Rounded down from the GitHub Releases total, checked 2026-12-30. */
    downloads?: string;
    platform: string;
    /** Names the banner (`apps/<slug>.webp`, 1600x800), the icon (`apps/icons/<slug>.webp`) and the page anchor. */
    slug: string;
    links: AppLink[];
}

const release = (repo: string) => `https://github.com/PrinceSanguan/${repo}/releases/latest`;

/** What we offer, shown at the top of the page. */
export const OFFERS = ['Mobile apps', 'Websites and business systems', 'Games', 'Capstone systems'];

/** Banners on the first screen. Six fill it without scrolling. */
export const TOP_APPS = ['kara-okay', 'biyaherong-chess-coach', 'radio-okay', 'tsekmo', 'ngiti-mo', 'block-okay'];

/** The full list, most downloaded first. */
export const APPS: App[] = [
    {
        name: 'Kara-okay',
        line: 'Sing OPM and international hits on your phone or TV. Free, no ads.',
        downloads: '470,000+',
        platform: 'Android, TV and PC',
        slug: 'kara-okay',
        links: [{ label: 'Download', href: release('KARA-OKAY') }],
    },
    {
        name: 'Radio Okay',
        line: 'Philippine FM and AM stations, plus radio from around the world. Free.',
        downloads: '24,000+',
        platform: 'Android',
        slug: 'radio-okay',
        links: [{ label: 'Download', href: release('RADIO-OKAY') }],
    },
    {
        name: 'Biyaherong Chess Coach',
        line: 'Chess training for Filipino players, with puzzles, lessons and coach bots.',
        platform: 'iPhone and Android',
        slug: 'biyaherong-chess-coach',
        links: [
            { label: 'App Store', href: 'https://apps.apple.com/us/app/biyaherong-chess-coach/id6762338466' },
            { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.prince24pogi.biyaherongchessapp' },
        ],
    },
    {
        name: 'PDF-Okay',
        line: 'Read, fill, sign and merge PDFs, even without internet. Free.',
        downloads: '12,000+',
        platform: 'Android and PC',
        slug: 'pdf-okay',
        links: [{ label: 'Download', href: release('PDF-OKAY') }],
    },
    {
        name: 'Kinig-Okay',
        line: 'Music app that puts OPM first and goes easy on prepaid data. Free.',
        downloads: '8,000+',
        platform: 'Android',
        slug: 'kinig-okay',
        links: [{ label: 'Download', href: release('KINIG-OKAY') }],
    },
    {
        name: 'POS-Okay',
        line: 'Sales, stock and utang list for sari-sari stores and karinderyas. Free.',
        downloads: '7,000+',
        platform: 'Android',
        slug: 'pos-okay',
        links: [{ label: 'Download', href: release('POS-OKAY') }],
    },
    {
        name: 'TsekMo',
        line: 'Teachers scan the answer sheet with a phone and get the score right away. Free 24-hour trial.',
        downloads: '3,000+',
        platform: 'Android',
        slug: 'tsekmo',
        links: [{ label: 'Download', href: release('CHECKMO') }],
    },
    {
        name: 'Seaman-Okay',
        line: 'Reviewer and guide for Filipino seafarers that works with no signal. Free.',
        downloads: '2,000+',
        platform: 'Android',
        slug: 'seaman-okay',
        links: [{ label: 'Download', href: release('SEAMAN-OKAY') }],
    },
    {
        name: 'NgitiMo',
        line: 'Photobooth for weddings, birthdays and fiestas. Free 24-hour trial.',
        downloads: '1,000+',
        platform: 'Windows',
        slug: 'ngiti-mo',
        links: [{ label: 'Download', href: release('NGITIMO') }],
    },
    {
        name: 'Block Okay',
        line: 'Our first game: a block puzzle with 25 levels and real prizes. Free, no ads.',
        downloads: '1,000+',
        platform: 'Android',
        slug: 'block-okay',
        links: [{ label: 'Download', href: release('BLOCK-OKAY') }],
    },
];

export interface System {
    name: string;
    line: string;
    href: string;
}

export const SYSTEMS: System[] = [
    {
        name: 'MASTERmind Chess Café',
        line: 'Player queue, ratings and café management',
        href: 'https://www.mastermindchesscafe.com/',
    },
    {
        name: 'CivicHub',
        line: 'Barangay events and resident records',
        href: 'https://bemsis.psanguan.com/',
    },
    {
        name: 'CostumeHub',
        line: 'Costume rental and inventory',
        href: 'https://rental.psanguan.com/',
    },
    {
        name: 'PSU Academic System',
        line: 'School and academic management',
        href: 'https://psu.psanguan.com/',
    },
    {
        name: 'Academic Performance System',
        line: 'Student grades and certificates',
        href: 'https://sfcg.psanguan.com/',
    },
];
