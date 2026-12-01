import { useEffect, useState } from 'react'
import { HiMenu } from 'react-icons/hi' // Impor ikon HiMenu dari react-icons/hi
import { Link } from 'react-router-dom'

const Navbar = ({ fixed = true }) => {
  const [show, setShow] = useState(false)
  const [scroll, setScroll] = useState(false)

  const handleClick = () => {
    setShow(!show)
  }
  let menuActive = show ? 'left-0' : '-left-full'

  useEffect(() => {
    if (!fixed) return

    const handleScroll = () => {
      if (window.scrollY > 5) {
        setScroll(true)
        setShow(false)
      } else {
        setScroll(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [fixed])

  const activeScroll = scroll ? 'py-6 bg-white shadow' : 'py-4'

  return (
    <div className={`navbar ${fixed ? 'fixed top-0' : 'relative'} w-full transition-all ${activeScroll} z-50`}>
      <div className='container mx-auto px-4'>
        <div className='navbar-box flex items-center justify-between'>
          <div className='logo'>
            <h1 className='sm:text-2xl text-xl font-bold'>Renn</h1>
          </div>
          <ul
            className={`flex lg:gap-12 md:static md:flex-row md:shadow-none md:bg-transparent md:w-auto md:h-full md:translate-y-0 md:text-black md:p-0 md:m-0 md:transition-none gap-8 fixed ${menuActive} top-1/2 -translate-y-1/2 flex-col px-8 py-6 rounded shadow-lg bg-slate-100 font-bold text-teal-600 transition-all`}
          >
            <li>
              <Link to='/#home' className='font-medium opacity-75'>
                Home
              </Link>
            </li>
            <li>
              <Link to='/#about' className='font-medium opacity-75'>
                About
              </Link>
            </li>
                        <li>
              <Link to='/#skills' className='font-medium opacity-75'>
                Skills
              </Link>
            </li>
            <li>
              <Link to='/#projects' className='font-medium opacity-75'>
                Projects
              </Link>
            </li>
            <li>
              <Link to='/blog' className='font-medium opacity-75'>
                Blog
              </Link>
            </li>
          </ul>
          <div className='social flex items-center gap-2'>
            <Link to='#social' className='bg-teal-600 px-5 py-2 rounded-full text-white font-bold hover:bg-teal-700 transition-all'>
              Social Media
            </Link>
            <HiMenu className='text-3xl md:hidden block' onClick={handleClick} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
