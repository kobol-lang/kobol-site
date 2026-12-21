import { Link } from 'react-router-dom'
import { BLOG_POSTS } from '../data/blogPosts'
import { Seo } from '../components/Seo'
import { SiteShell } from '../components/SiteShell'

export default function Blog() {
  const posts = [...BLOG_POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished))

  return (
    <SiteShell>
      <Seo
        title="Kobol Blog"
        description="Release notes, language design, JVM targets, editor tooling, and production examples from the Kobol project."
        path="/blog"
      />
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-medium text-clay-500 uppercase tracking-wide mb-3">Blog</p>
          <h1 className="text-4xl font-bold text-clay-900 mb-4">Build readable business software</h1>
          <p className="text-lg text-clay-600 mb-12">
            Release notes, design decisions, and practical examples from the Kobol project.
          </p>
          <div className="space-y-6">
            {posts.map((post) => (
              <article key={post.slug} className="rounded-xl border border-clay-200 bg-warm-panel p-6">
                <time className="text-sm text-clay-500" dateTime={post.datePublished}>{post.datePublished}</time>
                <h2 className="text-2xl font-semibold text-clay-900 mt-2 mb-3">
                  <Link to={`/blog/${post.slug}`} className="hover:text-clay-500">{post.title}</Link>
                </h2>
                <p className="text-clay-600 mb-4">{post.summary}</p>
                <Link to={`/blog/${post.slug}`} className="font-medium text-clay-700 hover:text-clay-500">
                  Read post
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
