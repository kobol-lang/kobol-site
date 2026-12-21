import { Link, Navigate, useParams } from 'react-router-dom'
import { JsonLd } from '../components/JsonLd'
import { Seo } from '../components/Seo'
import { SiteShell } from '../components/SiteShell'
import { getBlogPost } from '../data/blogPosts'

function linkify(text: string) {
  return text.split(/(https?:\/\/[^\s]+)/g).map((part, index) =>
    part.match(/^https?:\/\//)
      ? <a key={`${part}-${index}`} href={part} target="_blank" rel="noopener noreferrer" className="text-clay-700 underline break-words">{part}</a>
      : part
  )
}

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
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{linkify(paragraph)}</p>)}
                  {section.code ? (
                    <pre className="rounded-xl bg-clay-950 p-5 overflow-x-auto text-sm leading-relaxed">
                      <code className="text-clay-100 font-mono">{section.code}</code>
                    </pre>
                  ) : null}
                </div>
              </section>
            ))}
          </div>
          <section className="mt-12 border-t border-clay-200 pt-8">
            <h2 className="text-xl font-semibold text-clay-900 mb-3">Cite this post</h2>
            <p className="text-sm text-clay-600">
              The Kobol Project. ({new Date(post.datePublished).getUTCFullYear()}). <em>{post.title}</em>.{' '}
              <a
                href={`https://kobol-lang.org/blog/${post.slug}`}
                className="text-clay-700 underline break-words"
              >
                https://kobol-lang.org/blog/{post.slug}
              </a>
            </p>
          </section>
        </div>
      </article>
    </SiteShell>
  )
}
