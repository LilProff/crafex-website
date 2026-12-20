import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Work from './pages/Work.jsx'
import Gallery from './pages/Gallery.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import Services from './pages/Services.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import { reducedMotion } from './lib/motion.js'

gsap.registerPlugin(ScrollTrigger)

// Smooth scrolling, and where the page sits after moving between pages.
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (reducedMotion()) return undefined
    const lenis = new Lenis({ duration: 1.05 })
    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])

  useEffect(() => {
    const lenis = window.__lenis
    const settle = () => {
      const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
      if (target) {
        if (lenis) lenis.scrollTo(target, { immediate: true, offset: -88 })
        else target.scrollIntoView()
      } else if (lenis) {
        lenis.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo(0, 0)
      }
    }
    settle()
    // Pinned sections change the page height once they are measured; settle again afterwards.
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
      if (hash) settle()
    }, 120)
    return () => clearTimeout(timer)
  }, [pathname, hash])

  return null
}

function Shell() {
  const { pathname } = useLocation()
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
      >
        Skip to the page content
      </a>
      <ScrollManager />
      <Nav />
      <main id="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <div key={pathname} className="wipe" aria-hidden="true" />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Shell />
    </BrowserRouter>
  )
}
