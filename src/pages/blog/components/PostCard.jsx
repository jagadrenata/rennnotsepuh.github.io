const formatDate = (date) =>
  new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${date}T00:00:00`))

const PostCard = ({ post, onOpen }) => {
  return (
    <article className='group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60'>
      <button type='button' onClick={() => onOpen(post)} className='block overflow-hidden text-left' aria-label={`Baca ${post.title}`}>
        <img src={post.image} alt={post.title} loading='lazy' className='h-48 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-52' />
      </button>
      <div className='flex flex-1 flex-col p-5'>
        <div className='mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold'>
          <span className='rounded-full bg-teal-50 px-3 py-1 text-teal-700'>{post.category}</span>
          <span className='text-slate-400'>{post.readTime}</span>
        </div>
        <button type='button' onClick={() => onOpen(post)} className='text-left'>
          <h3 className='text-lg font-bold leading-snug text-slate-900 transition group-hover:text-teal-700'>{post.title}</h3>
        </button>
        <p className='mt-3 flex-1 text-sm leading-7 text-slate-500'>{post.excerpt}</p>
        <div className='mt-5 flex items-center justify-between border-t border-slate-100 pt-4'>
          <span className='text-xs text-slate-400'>{formatDate(post.date)}</span>
          <button type='button' onClick={() => onOpen(post)} className='text-sm font-bold text-teal-700 transition hover:text-teal-500'>
            Baca artikel <span aria-hidden='true'>→</span>
          </button>
        </div>
      </div>
    </article>
  )
}

export default PostCard
