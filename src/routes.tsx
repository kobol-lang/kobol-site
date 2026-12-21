import type { RouteRecord } from 'vite-react-ssg'
import App from './App'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Capabilities from './pages/Capabilities'
import { BLOG_POSTS } from './data/blogPosts'

export const routes: RouteRecord[] = [
  { index: true, element: <App /> },
  { path: 'blog', element: <Blog /> },
  {
    path: 'blog/:slug',
    element: <BlogPost />,
    getStaticPaths: () => BLOG_POSTS.map((post) => `/blog/${post.slug}`),
  },
  { path: 'capabilities', element: <Capabilities /> },
]
