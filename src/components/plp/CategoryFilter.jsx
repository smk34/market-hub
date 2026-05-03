import React from 'react'
import { categories } from '../../data/products'

export const CategoryFilter = ({ selectedCategory, onCategoryChange }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="font-bold text-lg mb-4">Categories</h3>
      <div className="space-y-3">
        <button
          onClick={() => onCategoryChange(null)}
          className={`block w-full text-left px-4 py-2 rounded transition ${
            selectedCategory === null
              ? 'bg-gray-900 text-white'
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
          }`}
        >
          All Products
        </button>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`block w-full text-left px-4 py-2 rounded transition ${
              selectedCategory === category
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  )
}
