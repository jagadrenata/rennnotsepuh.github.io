import {Routes, Route} from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import ArticlePage from './pages/blog/ArticlePage'
import Blog from './pages/blog'


export default function App() {
  return(
    <Routes>
      <Route path="/" element={<Page/>} />
      <Route path="/blog" element={<BlogPage/>} />
      <Route path="/blog/:slug" element={<ArticlePageWithNavbar/>}/>
    </Routes>
  )
}

function Page() {
  return (
    <div className='absolute top-0 z-[-2] h-screen w-screen bg-white bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]'>
      {/* Navbar */}
      <Navbar />
      {/* HomePage */}
      <HomePage />

      {/* Footer */}
      <Footer />
    </div>
  )
}


function BlogPage() {
  return (
    <>
      <ScrollToTop />

      <div className='relative min-h-screen overflow-x-hidden bg-white text-slate-800'>
        <div className='pointer-events-none absolute inset-x-0 top-0 -z-0 h-[560px] bg-[radial-gradient(100%_55%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_70%,rgba(0,163,255,0)_100%)]' />
        <Navbar />
        <main className='relative z-10 min-h-[70vh] pt-24'>
          <Blog />
        </main>
        <Footer />
      </div>
    </>
  )
}

function ArticlePageWithNavbar() {
  return (
    <>
      <ScrollToTop />

      <div className='relative min-h-screen overflow-x-hidden bg-white text-slate-800'>
        <div className='pointer-events-none absolute inset-x-0 top-0 -z-0 h-[560px] bg-[radial-gradient(100%_55%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_70%,rgba(0,163,255,0)_100%)]' />
        <Navbar fixed={false} />
        <main className='relative z-10 min-h-[70vh] pt-24'>
          <ArticlePage />
        </main>
        <Footer />
      </div>
    </>
  )
}