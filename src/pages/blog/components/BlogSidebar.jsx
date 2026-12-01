import { FaArrowRight, FaSearch } from 'react-icons/fa'
import { profile } from '../data'

const BlogSidebar = ({
  posts,
  onOpenPost,
  searchTerm,
  onSearch,
  categories = [],
  activeCategory = 'Semua',
  onCategoryChange,
}) => {
  const recentPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4)
  const tagList = [...new Set(posts.flatMap((post) => post.tags))].slice(0, 10)

  return (
    <aside className='space-y-6'>
      {onSearch && (
        <section className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'>
          <h2 className='mb-4 text-base font-bold text-slate-900'>Cari artikel</h2>
          <label className='relative block'>
            <span className='sr-only'>Cari judul atau topik artikel</span>
            <FaSearch className='absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400' />
            <input
              type='search'
              value={searchTerm}
              onChange={(event) => onSearch(event.target.value)}
              placeholder='Cari sesuatu...'
              className='w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10'
            />
          </label>
        </section>
      )}

      <section id='about' className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'>
        <div className='flex items-center gap-3'>
          <div className='flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-lg font-bold text-white'>
            {profile.initials}
          </div>
          <div>
            <h2 className='font-bold text-slate-900'>{profile.name}</h2>
            <p className='mt-1 text-xs leading-5 text-teal-700'>{profile.role}</p>
          </div>
        </div>
        <p className='mt-4 text-sm leading-7 text-slate-500'>{profile.description}</p>
      </section>

      {categories.length > 0 && (
        <section id='skills' className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'>
          <h2 className='mb-4 text-base font-bold text-slate-900'>Kategori</h2>
          <div className='flex flex-wrap gap-2'>
            {categories.map((category) =>
              onCategoryChange ? (
                <button
                  type='button'
                  key={category}
                  onClick={() => onCategoryChange(category)}
                  className={`rounded-full px-3 py-2 text-xs font-semibold transition ${activeCategory === category ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-700'}`}
                >
                  {category}
                </button>
              ) : (
                <span key={category} className='rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600'>
                  {category}
                </span>
              ),
            )}
          </div>
        </section>
      )}

      <section id='projects' className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'>
        <div className='mb-4 flex items-center justify-between'>
          <h2 className='text-base font-bold text-slate-900'>Artikel terbaru</h2>
          <span className='text-xs text-slate-400'>Latest</span>
        </div>
        <div className='space-y-4'>
          {recentPosts.map((post) => (
            <button type='button' key={post.id} onClick={() => onOpenPost(post)} className='group flex w-full gap-3 text-left'>
              <img src={post.image} alt='' loading='lazy' className='h-16 w-16 shrink-0 rounded-xl object-cover' />
              <span className='min-w-0 flex-1'>
                <span className='line-clamp-2 block text-sm font-semibold leading-5 text-slate-800 transition group-hover:text-teal-700'>{post.title}</span>
                <span className='mt-1 block text-xs text-slate-400'>{post.readTime}</span>
              </span>
              <FaArrowRight className='mt-1 shrink-0 text-xs text-slate-300 transition group-hover:translate-x-1 group-hover:text-teal-600' />
            </button>
          ))}
        </div>
      </section>

      <section className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'>
        <h2 className='mb-4 text-base font-bold text-slate-900'>Topik populer</h2>
        <div className='flex flex-wrap gap-2'>
          {tagList.map((tag) => (
            <span key={tag} className='rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-500'>
              # {tag}
            </span>
          ))}
        </div>
      </section>
    </aside>
  )
}

export default BlogSidebar
