import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { useAppStore } from './store/useAppStore'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import ContactPage from './pages/ContactPage'
import AgeGate from './components/AgeGate'

function Init() {
  const { initTheme, language, setLanguage } = useAppStore()
  useEffect(() => {
    initTheme()
    setLanguage(language)
  }, []) // eslint-disable-line
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <Init />
      <AgeGate />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="contact"  element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
