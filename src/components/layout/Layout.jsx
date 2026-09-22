import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './Navbar'
import Footer from './Footer'
import ToastProvider from '../ui/ToastProvider'
import ScrollProgress from '../ui/ScrollProgress'
import ScrollToTop from '../ui/ScrollToTop'
import PageMeta from '../ui/PageMeta'

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.15 },
  },
}

function Layout() {
  const location = useLocation()

  return (
    <div className="mesh-bg grid-bg relative flex min-h-svh flex-col overflow-x-hidden">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <PageMeta />
      <ScrollProgress />

      <ToastProvider />
      <Navbar />
      <ScrollToTop />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          id="main-content"
          tabIndex="-1"
          className="relative z-10 flex-1 pt-24 sm:pt-28"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <Footer />
    </div>
  )
}

export default Layout
