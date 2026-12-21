import { Link, Navigate, useParams } from 'react-router-dom'
import { JsonLd } from '../components/JsonLd'
import { Seo } from '../components/Seo'
import { SiteShell } from '../components/SiteShell'
import { getBlogPost } from '../data/blogPosts'

export default function BlogPost() {
  const { slug = '' } = useParams()
  const post = getBlogPost(slug)
  if (!post) return <Navigate to="/blog" replace />

  const structured = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    author: { '@type': 'Person', name: 'mrtinkz', sameAs: 'https://github.com/mrtinkz' },
    publisher: { '@type': 'Organization', name: 'The Kobol Project' },
    mainEntityOfPage: `https://kobol-lang.org/blog/${post.slug}`,
  }

  return (
    <SiteShell>
      <Seo title={post.title} description={post.description} path={`/blog/${post.slug}`} />
      <JsonLd data={structured} />
      <article className="py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <Link to="/blog" className="text-sm font-medium text-clay-600">Blog</Link>
          <h1 className="text-4xl sm:text-5xl font-bold text-clay-900 mt-3 mb-3">{post.title}</h1>
          <p className="text-sm text-clay-500 mb-10">
            The Kobol Project · <time dateTime={post.datePublished}>{post.datePublished}</time>
          </p>
          <div className="space-y-8 text-lg leading-relaxed text-clay-700">
            {post.sections.map((section, index) => (
              <section key={`${post.slug}-${index}`}>
                {section.heading && <h2 className="text-2xl font-semibold text-clay-900 mb-3">{section.heading}</h2>}
                <div className="space-y-5">
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </section>
            ))}
          </div>
        </div>
      </article>
    </SiteShell>
  )
}
