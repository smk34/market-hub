import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { Header } from './components/shared/Header'
import { Footer } from './components/shared/Footer'
import { HeroSection } from './components/home/HeroSection'
import { FeaturedProducts } from './components/home/FeaturedProducts'
import { CategoryShowcase } from './components/home/CategoryShowcase'
import { ProductGrid } from './components/plp/ProductGrid'
import { ProductDetail } from './components/pdp/ProductDetail'
import { CartSidebar } from './components/cart/CartSidebar'

function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <CategoryShowcase />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="flex flex-col min-h-screen bg-white">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductGrid />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<CartSidebar />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CartProvider>
    </BrowserRouter>
  )
}

export default App
