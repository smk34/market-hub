import React, { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products } from '../../data/products'
import { ProductCard } from './ProductCard'
import { CategoryFilter } from './CategoryFilter'
import { SortDropdown } from './SortDropdown'

export const ProductGrid = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [sortBy, setSortBy] = useState('newest')

  const selectedCategory = searchParams.get('category') || null

  const filteredAndSorted = useMemo(() => {
    let result = [...products]

    // Filter by category
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory)
    }

    // Sort
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price)
    }

    return result
  }, [selectedCategory, sortBy])

  const handleCategoryChange = (category) => {
    if (category) {
      setSearchParams({ category })
    } else {
      setSearchParams({})
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        {selectedCategory ? selectedCategory : 'All Products'}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside>
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
        </aside>

        {/* Products */}
        <div className="lg:col-span-3">
          <div className="mb-8">
            <SortDropdown sortBy={sortBy} onSortChange={setSortBy} />
          </div>

          {filteredAndSorted.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">No products found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredAndSorted.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
