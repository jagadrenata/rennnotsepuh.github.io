import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaClock, FaRegCommentDots } from "react-icons/fa";
import BlogSidebar from "./components/BlogSidebar";
import PostCard from "./components/PostCard";
import { posts } from "./data";
import { Helmet } from "react-helmet-async";

const formatDate = (date) =>
  new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));

const ImageModal = ({ images, activeIndex, onClose, onChange }) => {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") {
        onChange((activeIndex + 1) % images.length);
      }
      if (event.key === "ArrowLeft") {
        onChange((activeIndex - 1 + images.length) % images.length);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, images.length, onClose, onChange]);

  if (activeIndex === null || !images[activeIndex]) return null;

  const currentImage = images[activeIndex];

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col bg-black/95"
      onClick={onClose}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 text-white sm:px-8">
        <span className="text-sm font-medium">
          {activeIndex + 1} / {images.length}
        </span>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup galeri"
          className="rounded-full bg-white/10 px-4 py-2 text-2xl transition hover:bg-white/20"
        >
          ×
        </button>
      </div>

      {/* Preview */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-5">
        {images.length > 1 && (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onChange((activeIndex - 1 + images.length) % images.length);
            }}
            aria-label="Gambar sebelumnya"
            className="absolute left-3 z-10 rounded-full bg-white/10 px-4 py-3 text-2xl text-white transition hover:bg-white/25 sm:left-8"
          >
            ‹
          </button>
        )}

        <img
          key={activeIndex}
          src={currentImage.src}
          alt={currentImage.alt || "Preview gambar"}
          onClick={(event) => event.stopPropagation()}
          className="max-h-full max-w-full rounded-lg object-contain"
        />

        {images.length > 1 && (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onChange((activeIndex + 1) % images.length);
            }}
            aria-label="Gambar berikutnya"
            className="absolute right-3 z-10 rounded-full bg-white/10 px-4 py-3 text-2xl text-white transition hover:bg-white/25 sm:right-8"
          >
            ›
          </button>
        )}
      </div>

      {/* Caption */}
      <div className="px-5 pb-6 text-center text-sm text-white/70">
        {currentImage.caption || currentImage.alt || ""}
      </div>
    </div>
  );
};

const ImageGroup = ({ block, onImageClick }) => {
  const images = block.images || [];

  if (images.length === 0) return null;

  return (
    <>
      <div className="my-8 grid grid-cols-2 gap-3 md:grid-cols-[1.6fr_1fr]">
        {/* Main Image */}
        <button
          type="button"
          onClick={() => onImageClick(images[0])}
          className="group relative col-span-2 aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 md:col-span-1 md:row-span-2 md:aspect-auto"
        >
          <img
            src={images[0].src}
            alt={images[0].alt || "Gambar utama"}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/20">
            <span className="rounded-full bg-white/90 p-3 text-slate-800 opacity-0 shadow-lg transition group-hover:opacity-100">
              ⌕
            </span>
          </span>
        </button>

        {/* Right Images */}
        {images.slice(1, 3).map((image, index) => (
          <button
            key={index}
            type="button"
            onClick={() => onImageClick(image)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 md:aspect-auto"
          >
            <img
              src={image.src}
              alt={image.alt || `Gambar ${index + 2}`}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/20">
              <span className="rounded-full bg-white/90 p-3 text-slate-800 opacity-0 shadow-lg transition group-hover:opacity-100">
                ⌕
              </span>
            </span>
          </button>
        ))}
      </div>

      {block.caption && (
        <p className="-mt-4 mb-8 text-center text-sm text-slate-400">
          {block.caption}
        </p>
      )}
    </>
  );
};

const ArticleContent = ({ blocks = [], onImageClick }) => (
  <div className="article-content">
    {blocks.map((block, index) => {
      if (block.type === "h2") {
        return (
          <h2
            key={index}
            className="mb-4 mt-10 text-2xl font-bold tracking-tight text-slate-900"
          >
            {block.text}
          </h2>
        );
      }

      if (block.type === "list") {
        return (
          <ul
            key={index}
            className="my-6 list-disc space-y-3 pl-6 text-[15px] leading-8 text-slate-600 marker:text-teal-600"
          >
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        );
      }

      if (block.type === "quote") {
        return (
          <blockquote
            key={index}
            className="my-8 rounded-r-xl border-l-4 border-teal-500 bg-teal-50/80 px-6 py-5 text-lg font-medium leading-8 text-slate-700"
          >
            <p>“{block.text}”</p>

            {block.author && (
              <cite className="mt-3 block text-sm font-semibold not-italic text-teal-700">
                — {block.author}
              </cite>
            )}
          </blockquote>
        );
      }

      {
        /* Single Image */
      }
      if (block.type === "image") {
        return (
          <figure key={index} className="my-8">
            <button
              type="button"
              onClick={() => onImageClick(block)}
              className="group block w-full overflow-hidden rounded-2xl text-left"
            >
              <img
                src={block.src}
                alt={block.alt || "Gambar artikel"}
                loading="lazy"
                className="w-full rounded-2xl border border-slate-200 object-cover shadow-sm transition duration-500 group-hover:scale-[1.01]"
              />
            </button>

            {block.caption && (
              <figcaption className="mt-3 text-center text-sm text-slate-400">
                {block.caption}
              </figcaption>
            )}
          </figure>
        );
      }

      {
        /* Image Group */
      }
      if (block.type === "imageGroup") {
        return (
          <ImageGroup key={index} block={block} onImageClick={onImageClick} />
        );
      }

      return (
        <p key={index} className="mb-5 text-[15px] leading-8 text-slate-600">
          {block.text}
        </p>
      );
    })}
  </div>
);

const ArticlePage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  // Cari artikel berdasarkan slug pada URL: /blog/:slug
  const post = posts.find((item) => item.slug === slug);

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [modalImages, setModalImages] = useState([]);
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  const openImageModal = (image) => {
    // Kumpulkan semua gambar dari artikel
    const allImages = [
      {
        src: post.image,
        alt: post.title,
        caption: post.title,
      },
      ...post.content.flatMap((block) => {
        if (block.type === "image") {
          return [
            {
              src: block.src,
              alt: block.alt,
              caption: block.caption,
            },
          ];
        }

        if (block.type === "imageGroup") {
          return block.images || [];
        }

        return [];
      }),
    ];

    // Temukan gambar yang diklik
    const index = allImages.findIndex((item) => item.src === image.src);

    setModalImages(allImages);
    setActiveImageIndex(index >= 0 ? index : 0);
  };

  const closeImageModal = () => setActiveImageIndex(null);
  const [commentsByPost, setCommentsByPost] = useState({});
  const comments = post ? commentsByPost[post.id] || [] : [];

  // Muat komentar sesuai artikel. Setiap artikel memiliki penyimpanan sendiri.
  useEffect(() => {
    if (!post) return;

    setCommentsByPost((current) => {
      if (Object.prototype.hasOwnProperty.call(current, post.id))
        return current;

      try {
        const saved = JSON.parse(
          localStorage.getItem(`renn-blog-comments-${post.id}`) || "[]",
        );
        return { ...current, [post.id]: Array.isArray(saved) ? saved : [] };
      } catch {
        return { ...current, [post.id]: [] };
      }
    });
  }, [post?.id]);

  // Simpan komentar untuk artikel yang sedang dibuka.
  useEffect(() => {
    if (!post || !Object.prototype.hasOwnProperty.call(commentsByPost, post.id))
      return;

    try {
      localStorage.setItem(
        `renn-blog-comments-${post.id}`,
        JSON.stringify(commentsByPost[post.id]),
      );
    } catch {
      // Komentar tetap tampil selama halaman terbuka jika penyimpanan browser tidak tersedia.
    }
  }, [commentsByPost, post?.id]);

  const openPost = (nextPost) => {
    navigate(`/blog/${nextPost.slug}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCommentSubmit = (event) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanMessage || !post) return;

    const newComment = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      name: cleanName,
      message: cleanMessage,
      date: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    setCommentsByPost((current) => ({
      ...current,
      [post.id]: [...(current[post.id] || []), newComment],
    }));
    setName("");
    setMessage("");
  };

  // Tampilkan halaman 404 jika slug tidak cocok dengan data artikel.
  if (!post) {
    return (
      <>
        <Helmet>
          <title>Artikel Tidak Ditemukan | Renn</title>
          <meta name="robots" content="noindex, follow" />
        </Helmet>
        <div className="container mx-auto max-w-7xl px-4 py-24 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">
            404 — Artikel tidak ditemukan
          </p>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900">
            Artikel yang kamu cari tidak tersedia.
          </h1>
          <button
            type="button"
            onClick={() => navigate("/blog")}
            className="mt-6 rounded-full bg-teal-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
          >
            Kembali ke blog
          </button>
        </div>
      </>
    );
  }

  //helmet async metadata
  const siteName = "Jagad Renata | Blogs";
  const siteUrl = "https://renn.biz.id"; // Ganti dengan domain asli

  const pageTitle = `${post.title} | ${siteName}`;
  const pageDescription = post.excerpt.slice(0, 160);
  const pageUrl = `${siteUrl}/blog/${post.slug}`;
  const pageImage = new URL(post.image, siteUrl).href;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: pageDescription,
    image: [pageImage],
    author: {
      "@type": "Person",
      name: post.author,
    },
    datePublished: post.date,
    dateModified: post.updatedAt || post.date,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    publisher: {
      "@type": "Person",
      name: siteName,
    },
  };

  const relatedPosts = posts
    .filter((item) => item.id !== post.id)
    .sort(
      (a, b) =>
        Number(b.category === post.category) -
        Number(a.category === post.category),
    )
    .slice(0, 3);

  return (
    <>
      <Helmet>
        {/* Basic SEO */}
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="author" content={post.author} />
        <meta name="robots" content="index, follow" />

        {/* Canonical */}
        <link rel="canonical" href={pageUrl} />

        {/* Open Graph - Facebook, WhatsApp, dll */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={pageImage} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:site_name" content={siteName} />
        <meta property="article:published_time" content={post.date} />
        <meta property="article:author" content={post.author} />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={pageImage} />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      <div className="container mx-auto max-w-7xl px-4 pb-8 pt-10" id="home">
        <button
          type="button"
          onClick={() => navigate("/blog")}
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-teal-700"
        >
          <FaArrowLeft className="text-xs" /> Kembali ke semua artikel
        </button>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
          <article className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <button
              type="button"
              onClick={() =>
                openImageModal({
                  src: post.image,
                  alt: post.title,
                  caption: post.title,
                })
              }
              className="group block w-full overflow-hidden"
            >
              <img
                src={post.image}
                alt={post.title}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-[1.02] sm:h-96"
              />
            </button>
            <div className="px-5 py-7 sm:px-10 sm:py-10">
              <span className="rounded-full bg-teal-50 px-3 py-2 text-xs font-bold text-teal-700">
                {post.category}
              </span>
              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                {post.title}
              </h1>
              <p className="mt-5 text-base leading-8 text-slate-500">
                {post.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-slate-100 pb-7 text-xs text-slate-400">
                <span className="font-semibold text-slate-600">
                  Oleh {post.author}
                </span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span className="inline-flex items-center gap-2">
                  <FaClock /> {post.readTime}
                </span>
              </div>

              <div className="mx-auto mt-8 max-w-3xl">
                <ArticleContent
                  blocks={post.content}
                  onImageClick={openImageModal}
                />
                <div className="mt-10 flex flex-wrap gap-2 border-t border-slate-100 pt-6">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600"
                    >
                      # {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <section className="border-t border-slate-100 bg-slate-50/70 px-5 py-8 sm:px-10">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900">
                  Diskusi ({comments.length})
                </h2>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Punya pendapat atau pertanyaan? Tulis komentar di bawah.
              </p>

              <form
                onSubmit={handleCommentSubmit}
                className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
              >
                <div>
                  <label
                    htmlFor="comment-name"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Nama
                  </label>
                  <input
                    id="comment-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                    maxLength={60}
                    placeholder="Nama kamu"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                  />
                </div>
                <div>
                  <label
                    htmlFor="comment-message"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Komentar
                  </label>
                  <textarea
                    id="comment-message"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    required
                    maxLength={1000}
                    rows={4}
                    placeholder="Tulis komentar..."
                    className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm leading-6 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                  />
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-slate-400">
                    Komentar tersimpan di browser ini.
                  </p>
                  <button
                    type="submit"
                    className="rounded-full bg-teal-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
                  >
                    Kirim komentar
                  </button>
                </div>
              </form>

              <div className="mt-6 space-y-4">
                {comments.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-center text-sm text-slate-400">
                    Belum ada komentar. Jadilah yang pertama berkomentar.
                  </p>
                ) : (
                  comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="rounded-2xl border border-slate-200 bg-white p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-bold text-slate-800">
                          {comment.name}
                        </p>
                        <time className="text-xs text-slate-400">
                          {comment.date}
                        </time>
                      </div>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-600">
                        {comment.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </section>
          </article>

          <div className="min-w-0 lg:sticky lg:top-28">
            <BlogSidebar
              posts={posts}
              onOpenPost={openPost}
              categories={[...new Set(posts.map((item) => item.category))]}
            />
          </div>
        </div>

        {relatedPosts.length > 0 && (
          <section className="mt-16">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
                Keep exploring
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                Related posts
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Artikel lain yang mungkin menarik untuk kamu baca.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((relatedPost) => (
                <PostCard
                  key={relatedPost.id}
                  post={relatedPost}
                  onOpen={openPost}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <ImageModal
        images={modalImages}
        activeIndex={activeImageIndex}
        onClose={closeImageModal}
        onChange={setActiveImageIndex}
      />
    </>
  );
};

export default ArticlePage;
