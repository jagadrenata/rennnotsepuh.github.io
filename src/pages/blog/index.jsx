import { useNavigate } from 'react-router-dom'
import BlogPage from './BlogPage'
import { posts } from './data'

export default function Blog() {
  const navigate = useNavigate()

  const openPost = (post) => {
    navigate(`/blog/${post.slug}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return <BlogPage posts={posts} onOpenPost={openPost} />
}
