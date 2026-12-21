import { Head } from 'vite-react-ssg'

export function JsonLd({ data }: { data: unknown }) {
  return (
    <Head>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Head>
  )
}
