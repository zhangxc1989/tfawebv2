import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router'
import Home from './pages/Home'
import Product from './pages/Product'
import Cargo from './pages/Cargo'
import FeatureDetail from './pages/FeatureDetail'
import Technology from './pages/Technology'
import About from './pages/About'
import NewsList from './pages/NewsList'
import NewsDetail from './pages/NewsDetail'
import Downloads from './pages/Downloads'
import Contact from './pages/Contact'
import Admin from './pages/Admin'

/** 路由切换：有锚点则滚到锚点，否则回顶部 */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // 等页面渲染完成再滚
      const t = setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/product/cargo" element={<Cargo />} />
        <Route path="/product/features/:fid" element={<FeatureDetail />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/about" element={<About />} />
        <Route path="/news" element={<NewsList />} />
        <Route path="/news/:id" element={<NewsDetail />} />
        <Route path="/downloads" element={<Downloads />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  )
}
