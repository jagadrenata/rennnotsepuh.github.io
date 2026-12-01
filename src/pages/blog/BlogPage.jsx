import { useMemo, useState } from 'react'
import { FaArrowRight, FaRegClock } from 'react-icons/fa'
import BlogSidebar from './components/BlogSidebar'
import PostCard from './components/PostCard'
import { categories } from './data'

const formatDate = (date) =>
  new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${date}T00:00:00`))

const BlogPage = ({ posts, onOpenPost }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('Semua')

  const filteredPosts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    return posts.filter((post) => {
      const matchesCategory = activeCategory === 'Semua' || post.category === activeCategory
      const searchableText = `${post.title} ${post.excerpt} ${post.category} ${post.tags.join(' ')}`.toLowerCase()
      return matchesCategory && (!query || searchableText.includes(query))
    })
  }, [posts, searchTerm, activeCategory])

  const featuredPost = filteredPosts.find((post) => post.featured) || filteredPosts[0]
  const otherPosts = filteredPosts.filter((post) => post.id !== featuredPost?.id)

  return (
    <div className='container mx-auto max-w-7xl px-4 pb-8' id='home'>
      <section className='mx-auto max-w-3xl pb-12 pt-12 text-center sm:pt-16'>
        <span className='inline-flex items-center rounded-full border border-teal-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-teal-700 shadow-sm'>
          The Renn Journal
        </span>
        <h1 className='mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl'>
          Knowledge is <span className='text-teal-600'>power.</span>
        </h1>
        <p className='mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8'>
          Ruang untuk berbagi hal yang sedang dipelajari, proses membangun sesuatu, dan catatan seputar teknologi.
        </p>
      </section>

      <div className='grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10'>
        <div className='min-w-0'>
          {featuredPost && (
            <section className='mb-10 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm'>
              <button type='button' onClick={() => onOpenPost(featuredPost)} className='relative block w-full overflow-hidden text-left'>
                <img src={featuredPost.image} alt={featuredPost.title} className='h-60 w-full object-cover sm:h-80' />
                <span className='absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-teal-700 shadow-sm'>Artikel pilihan</span>
              </button>
              <div className='p-5 sm:p-8'>
                <div className='flex flex-wrap items-center gap-3 text-xs font-medium text-slate-400'>
                  <span className='font-bold text-teal-700'>{featuredPost.category}</span>
                  <span>•</span>
                  <span>{formatDate(featuredPost.date)}</span>
                  <span>•</span>
                  <span className='inline-flex items-center gap-1'><FaRegClock /> {featuredPost.readTime}</span>
                </div>
                <button type='button' onClick={() => onOpenPost(featuredPost)} className='mt-4 block text-left'>
                  <h2 className='text-2xl font-bold leading-tight text-slate-900 transition hover:text-teal-700 sm:text-3xl'>{featuredPost.title}</h2>
                </button>
                <p className='mt-4 max-w-3xl text-sm leading-7 text-slate-500 sm:text-base'>{featuredPost.excerpt}</p>
                <button type='button' onClick={() => onOpenPost(featuredPost)} className='mt-6 inline-flex items-center gap-3 rounded-full bg-teal-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-teal-700'>
                  Baca selengkapnya <FaArrowRight className='text-xs' />
                </button>
              </div>
            </section>
          )}

          <div className='mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between'>
            <div>
              <p className='text-xs font-bold uppercase tracking-[0.18em] text-teal-700'>Explore the blog</p>
              <h2 className='mt-2 text-2xl font-bold text-slate-900'>Artikel lainnya</h2>
            </div>
            <p className='text-sm text-slate-400'>{filteredPosts.length} artikel ditemukan</p>
          </div>

          {otherPosts.length > 0 ? (
            <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
              {otherPosts.map((post) => <PostCard key={post.id} post={post} onOpen={onOpenPost} />)}
            </div>
          ) : featuredPost ? (
            <div className='rounded-2xl border border-dashed border-slate-300 bg-white/70 p-8 text-center text-sm text-slate-500'>
              Belum ada artikel lain pada hasil pencarian ini.
            </div>
          ) : (
            <div className='rounded-2xl border border-dashed border-slate-300 bg-white/70 p-10 text-center'>
              <h3 className='font-bold text-slate-800'>Artikel tidak ditemukan</h3>
              <p className='mt-2 text-sm text-slate-500'>Coba kata kunci atau kategori yang berbeda.</p>
              <button type='button' onClick={() => { setSearchTerm(''); setActiveCategory('Semua') }} className='mt-4 rounded-full bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700'>Reset filter</button>
            </div>
          )}
        </div>

        <div className='min-w-0 lg:sticky lg:top-28'>
          <BlogSidebar
            posts={posts}
            onOpenPost={onOpenPost}
            searchTerm={searchTerm}
            onSearch={setSearchTerm}
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>
      </div>
    </div>
  )
}

export default BlogPage
