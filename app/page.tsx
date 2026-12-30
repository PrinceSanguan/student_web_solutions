import Image from 'next/image';

import { Clay } from '@/components/clay';
import { ContributionChart } from '@/components/contribution-chart';
import { APPS, OFFERS, SYSTEMS, TOP_APPS, type App } from '@/content/home';
import { FACEBOOK_URL, GITHUB_URL, MARK_PATH, SITE_NAME, TIKTOK_URL } from '@/lib/site';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-mint';

function AppMeta({ app }: { app: App }) {
    return (
        <p className="text-sm text-neutral-600">
            {app.downloads && <span className="text-brand-deep font-semibold">{app.downloads} downloads · </span>}
            {app.platform}
        </p>
    );
}

function AppLinks({ app }: { app: App }) {
    return (
        <div className="flex flex-wrap gap-2">
            {app.links.map((link) => (
                <a
                    key={link.href}
                    href={link.href}
                    aria-label={`${app.name}: ${link.label}`}
                    className={`bg-brand-deep hover:bg-brand-deep/85 inline-flex min-h-11 items-center rounded-md px-5 text-sm font-semibold text-white ${focus}`}
                    {...external}
                >
                    {link.label}
                </a>
            ))}
        </div>
    );
}

export default function HomePage() {
    const topApps = TOP_APPS.flatMap((slug) => APPS.find((app) => app.slug === slug) ?? []);

    return (
        <>
            <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
                <div className="flex items-center gap-3">
                    <Image src={MARK_PATH} alt="" width={40} height={40} className="rounded-md" />
                    <span className="text-brand-deep font-semibold">{SITE_NAME}</span>
                </div>
                <a
                    href={FACEBOOK_URL}
                    className={`text-brand-deep inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline ${focus}`}
                    {...external}
                >
                    Facebook
                </a>
            </header>

            <main>
                <section className="mx-auto grid max-w-6xl gap-x-10 gap-y-5 px-5 pt-2 pb-16 lg:grid-cols-[2fr_3fr] lg:grid-rows-[auto_1fr] lg:pt-4">
                    <div className="lg:pt-6">
                        <h1 className="font-display text-brand-deep text-3xl leading-[1.12] font-semibold min-[420px]:text-4xl">
                            We don&apos;t hand over demos.
                            <br />
                            We hand over systems.
                        </h1>
                        <ul className="mt-3 text-neutral-700 lg:mt-6 lg:space-y-2 lg:text-lg">
                            {OFFERS.map((offer) => (
                                <li key={offer}>{offer}</li>
                            ))}
                        </ul>
                    </div>

                    <ul className="grid grid-cols-2 content-start gap-3 sm:grid-cols-3 lg:row-span-2 lg:grid-cols-2">
                        {topApps.map((app) => (
                            <li key={app.slug}>
                                <a href={`#${app.slug}`} className={`block rounded-lg hover:opacity-90 ${focus}`}>
                                    <Image
                                        src={`/assets/apps/${app.slug}.webp`}
                                        alt={app.name}
                                        width={1600}
                                        height={800}
                                        loading="eager"
                                        sizes="(min-width: 1024px) 330px, (min-width: 640px) 33vw, 50vw"
                                        className="h-auto w-full rounded-lg"
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="self-start">
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                            <a
                                href={FACEBOOK_URL}
                                className={`bg-brand-deep hover:bg-brand-deep/85 inline-flex min-h-12 items-center rounded-md px-6 font-semibold text-white ${focus}`}
                                {...external}
                            >
                                Message us on Facebook
                            </a>
                            <a
                                href="#apps"
                                className={`text-brand-deep inline-flex min-h-12 items-center font-semibold underline-offset-4 hover:underline ${focus}`}
                            >
                                See all apps
                            </a>
                        </div>
                        <Clay
                            name="offers"
                            alt="A cash register, a laptop, a phone and a game controller made of clay"
                            width={896}
                            height={340}
                            className="mt-4 h-auto w-full max-w-md lg:mt-0"
                        />
                    </div>
                </section>

                <section aria-labelledby="apps" className="mx-auto max-w-6xl px-5 pb-20">
                    <h2 id="apps" className="font-display text-brand-deep scroll-mt-6 text-3xl font-semibold">
                        Our apps
                    </h2>
                    <ul className="mt-6 grid gap-x-12 border-t border-neutral-200 lg:grid-cols-2">
                        {APPS.map((app) => (
                            <li key={app.slug} id={app.slug} className="flex scroll-mt-6 gap-4 border-b border-neutral-200 py-6">
                                <Image
                                    src={`/assets/apps/icons/${app.slug}.webp`}
                                    alt=""
                                    width={64}
                                    height={64}
                                    className="size-16 shrink-0 rounded-xl"
                                />
                                <div className="flex min-w-0 flex-1 flex-col">
                                    <h3 className="text-lg font-semibold text-neutral-900">{app.name}</h3>
                                    <p className="mt-1 text-neutral-700">{app.line}</p>
                                    <div className="mt-2 mb-4">
                                        <AppMeta app={app} />
                                    </div>
                                    <div className="mt-auto flex items-end justify-between gap-3">
                                        <AppLinks app={app} />
                                        <Clay name={app.slug} width={224} height={224} className="size-24 shrink-0 sm:-mt-8 sm:size-28" />
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                <section aria-labelledby="systems" className="mx-auto max-w-6xl px-5 pb-20">
                    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <div className="md:pb-6">
                            <h2 id="systems" className="font-display text-brand-deep text-3xl font-semibold">
                                Systems and websites
                            </h2>
                            <p className="mt-2 text-neutral-700">Open any of them to see it live.</p>
                        </div>
                        <Clay
                            name="systems"
                            alt="A café cup, a barangay hall, a costume hat, a graduation cap and a certificate made of clay"
                            width={1040}
                            height={380}
                            className="h-auto w-full max-w-lg md:w-3/5"
                        />
                    </div>
                    <ul className="border-t border-neutral-200">
                        {SYSTEMS.map((system) => (
                            <li key={system.href} className="border-b border-neutral-200">
                                <a href={system.href} className={`group flex items-center justify-between gap-6 py-4 ${focus}`} {...external}>
                                    <span className="sm:flex sm:items-baseline sm:gap-4">
                                        <span className="block font-semibold text-neutral-900 sm:w-72">{system.name}</span>
                                        <span className="block text-neutral-600">{system.line}</span>
                                    </span>
                                    <span className="text-brand-deep shrink-0 font-semibold underline-offset-4 group-hover:underline">Open</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>

                <section aria-labelledby="thanks" className="bg-brand-deep text-white">
                    <div className="mx-auto grid max-w-6xl items-center gap-x-12 gap-y-10 px-5 py-16 sm:py-20 lg:grid-cols-2">
                        <div>
                            <h2 id="thanks" className="font-display text-4xl font-semibold sm:text-5xl">
                                Thank you!
                            </h2>
                            <p className="mt-4 max-w-xl text-lg text-white/90">
                                Salamat sa lahat ng gumagamit ng apps namin. For questions or if you want your own system, website, app or game,
                                message us on our Facebook page, Student Web Solutions.
                            </p>
                            <a
                                href={FACEBOOK_URL}
                                className={`text-brand-deep mt-8 inline-flex min-h-12 items-center rounded-md bg-white px-6 font-semibold hover:bg-white/90 ${focus}`}
                                {...external}
                            >
                                Message us on Facebook
                            </a>
                        </div>
                        <Clay
                            name="salamat"
                            alt="Salamat po! in clay letters, with a clay heart"
                            width={1040}
                            height={460}
                            className="h-auto w-full max-w-lg lg:max-w-none"
                        />
                    </div>
                </section>

                <section aria-labelledby="github" className="mx-auto max-w-6xl px-5 py-16">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                            <Image
                                src="/assets/images/prince-sanguan.webp"
                                alt="Prince Sanguan"
                                width={320}
                                height={320}
                                className="size-28 shrink-0 rounded-full"
                            />
                            <div>
                                <h2 id="github" className="font-display text-brand-deep text-3xl font-semibold">
                                    Prince Sanguan
                                </h2>
                                <p className="mt-1 max-w-xl text-neutral-700">
                                    I build everything on this page. I made 2,600+ code updates on GitHub in 2026. Every green square is a day I wrote
                                    code.
                                </p>
                                <a
                                    href={GITHUB_URL}
                                    className={`text-brand-deep mt-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4 ${focus}`}
                                    {...external}
                                >
                                    See my GitHub
                                </a>
                            </div>
                        </div>
                        <Clay name="cat" alt="A clay cat coding on a laptop" width={600} height={380} className="h-auto w-full max-w-72" />
                    </div>
                    <div className="mt-8">
                        <ContributionChart username="PrinceSanguan" />
                    </div>
                </section>
            </main>

            {/* The jeepney drives along the top edge of the footer. */}
            <div className="overflow-hidden border-b border-neutral-200">
                <div className="jeepney w-44 sm:w-56">
                    <Clay name="jeepney" width={520} height={300} className="h-auto w-full" />
                </div>
            </div>

            <footer className="px-5 text-neutral-600">
                <div className="mx-auto flex max-w-[69.5rem] flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6 text-sm">
                    <p>
                        © {new Date().getFullYear()} {SITE_NAME}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-6">
                        <label className="hover:text-brand-deep flex cursor-pointer items-center gap-2 py-2">
                            <input id="stop-clay" type="checkbox" className="accent-brand-deep size-4" />
                            Stop the animations
                        </label>
                        <a href={TIKTOK_URL} className={`hover:text-brand-deep py-2 hover:underline ${focus}`} {...external}>
                            TikTok
                        </a>
                        <a href={GITHUB_URL} className={`hover:text-brand-deep py-2 hover:underline ${focus}`} {...external}>
                            GitHub
                        </a>
                    </div>
                </div>
            </footer>
        </>
    );
}
