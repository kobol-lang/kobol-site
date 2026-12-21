import { Head } from 'vite-react-ssg'

const SITE_NAME = 'Kobol'
const SITE_URL = 'https://kobol-lang.org'
const SITE_IMAGE = `${SITE_URL}/logo-128.png`

export function Seo({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}) {
  const fullTitle = `${title} | ${SITE_NAME}`
  const url = `${SITE_URL}${path}`

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={SITE_IMAGE} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SITE_IMAGE} />
    </Head>
  )
}
