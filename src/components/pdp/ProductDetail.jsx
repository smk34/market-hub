import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { products } from '../../data/products'
import { DescriptionSection } from './DescriptionSection'
import { PriceSection } from './PriceSection'

export const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(p => p.id === id)

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h1>
        <button
          onClick={() => navigate('/products')}
          className="text-blue-600 hover:underline"
        >
          Back to products
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate(-1)}
        className="text-gray-600 hover:text-gray-900 mb-8 font-medium"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image */}
        <div className="bg-gray-100 rounded-lg overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details */}
        <div>
          <p className="text-sm text-gray-500 mb-2">{product.category}</p>
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            {product.name}
          </h1>

          <PriceSection product={product} />

          <div className="mt-12">
            <DescriptionSection product={product} />
          </div>
        </div>
      </div>
    </div>
  )
}
