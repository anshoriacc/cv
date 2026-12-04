import React from 'react'
import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import appCss from '../styles.css?url'
// Same file the fontsource CSS points at, so Vite emits one hashed asset.
import jakartaLatinFont from '@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2?url'

import { RESUME_DATA, SITE_URL } from '@/data/resume'

// Also the PDF filename when printed, so no apostrophes or fancy dashes.
const TITLE = `${RESUME_DATA.name} - Software Engineer Resume`
const DESCRIPTION = `Resume of ${RESUME_DATA.name}, a software engineer in Jakarta with 4+ years building web and mobile apps with React, TypeScript, TanStack, Next.js and Node.js.`
// The image is cached as immutable: bump when its text or design changes.
const OG_IMAGE = `${SITE_URL}/og.png?v=3`
const OG_IMAGE_ALT = `Resume of ${RESUME_DATA.name}, ${RESUME_DATA.title}`

const currentJob = RESUME_DATA.experiences.find(
  (experience) => experience.roles[0].endDate === 'Now',
)

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: SITE_URL,
  name: TITLE,
  mainEntity: {
    '@type': 'Person',
    name: RESUME_DATA.name,
    jobTitle: RESUME_DATA.title,
    description: RESUME_DATA.description,
    email: `mailto:${RESUME_DATA.email}`,
    url: RESUME_DATA.website.url,
    homeLocation: { '@type': 'Place', name: RESUME_DATA.location },
    ...(currentJob && {
      worksFor: { '@type': 'Organization', name: currentJob.company },
    }),
    alumniOf: RESUME_DATA.education.map((education) => ({
      '@type': 'CollegeOrUniversity',
      name: education.university,
    })),
    knowsAbout: RESUME_DATA.skills,
    sameAs: [
      RESUME_DATA.website.url,
      ...RESUME_DATA.social.map((social) => social.link),
    ],
  },
}

export const Route = createRootRoute({
  head: () => {
    return {
      meta: [
        { charSet: 'UTF-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'author', content: RESUME_DATA.name },
        // Lets the browser paint a dark canvas before the CSS arrives.
        { name: 'color-scheme', content: 'light dark' },
        { title: TITLE },
        { name: 'description', content: DESCRIPTION },
        {
          name: 'keywords',
          content:
            'Achmad Anshori, anshori, resume, CV, Software Engineer, Frontend Engineer, Full Stack Developer, Web Developer, React, TypeScript, TanStack, Next.js, Node.js, Jakarta, Indonesia',
        },
        {
          name: 'robots',
          content: 'index, follow, max-image-preview:large',
        },
        { property: 'og:type', content: 'profile' },
        { property: 'og:site_name', content: RESUME_DATA.name },
        { property: 'og:locale', content: 'en_US' },
        { property: 'og:url', content: SITE_URL },
        { property: 'og:title', content: TITLE },
        { property: 'og:description', content: DESCRIPTION },
        { property: 'og:image', content: OG_IMAGE },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:type', content: 'image/png' },
        { property: 'og:image:alt', content: OG_IMAGE_ALT },
        { property: 'profile:first_name', content: 'Achmad' },
        { property: 'profile:last_name', content: 'Anshori' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: TITLE },
        { name: 'twitter:description', content: DESCRIPTION },
        { name: 'twitter:image', content: OG_IMAGE },
        { name: 'twitter:image:alt', content: OG_IMAGE_ALT },
      ],
      links: [
        { rel: 'canonical', href: SITE_URL },
        { rel: 'icon', href: '/favicon.ico', type: 'image/x-icon' },
        { rel: 'apple-touch-icon', href: '/white192.png' },
        {
          rel: 'stylesheet',
          href: appCss,
        },
        // Without this the font is only discovered after the CSS is parsed,
        // so it lands late and text swaps from the fallback mid-read.
        {
          rel: 'preload',
          href: jakartaLatinFont,
          as: 'font',
          type: 'font/woff2',
          crossOrigin: 'anonymous',
        },
      ],
      scripts: [
        {
          src: 'https://analytics.anshori.com/script.js',
          'data-website-id': '9aafb460-f5c2-40ae-9449-3fc8321b60b5',
          defer: true,
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify(JSON_LD),
        },
      ],
    }
  },
  shellComponent: RootDocument,
  notFoundComponent: () => <p>Not Found</p>,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>

      <body className="text-foreground mx-auto flex min-h-screen max-w-2xl p-3 md:p-6 print:max-w-none print:p-0">
        {children}

        <Scripts />
      </body>
    </html>
  )
}
