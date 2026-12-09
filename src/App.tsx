// App shell: routes + shared nav, footer and "Say hello" pill.
import { Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Background from './components/Background'
import Nav from './components/Nav'
import Footer from './components/Footer'
import HelloPill from './components/HelloPill'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => { if (pathname !== '/') window.scrollTo(0, 0) }, [pathname])
  return (
    <div className="relative overflow-x-clip">
      <Background />
      <a href="#main" className="sr-only focus:not-sr-only fixed top-2 left-2 z-[100] bg-accent text-bg px-3 py-1">Skip to content</a>
      <Nav />
      <main id="main" className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <HelloPill />
    </div>
  )
}
