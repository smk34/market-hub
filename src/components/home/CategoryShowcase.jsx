import React from 'react'
import { Link } from 'react-router-dom'
import { categories } from '../../data/products'

export const CategoryShowcase = () => {
  const categoryInfo = {
    Electronics: 'High-tech gadgets and devices',
    Fashion: 'Trendy clothing and accessories',
    Home: 'Home decor and kitchenware'
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map(category => (
            <Link
              key={category}
              to={`/products?category=${category}`}
              className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition text-center"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{category}</h3>
              <p className="text-gray-600">{categoryInfo[category]}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
