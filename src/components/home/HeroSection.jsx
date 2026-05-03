import React from 'react'
import { Link } from 'react-router-dom'

export const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-gray-100 to-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Welcome to MarketHub
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Discover thousands of quality products from verified sellers. Shop with confidence.
        </p>
        <Link
          to="/products"
          className="inline-block bg-gray-900 text-white px-8 py-3 rounded font-semibold hover:bg-gray-800 transition"
        >
          Start Shopping
        </Link>
      </div>
    </section>
  )
}
