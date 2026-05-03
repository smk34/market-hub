import React, { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { formatINR } from '../../data/products'
import { QuantitySelector } from './QuantitySelector'

export const PriceSection = ({ product }) => {
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart(product.id, quantity)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div className="bg-gray-50 p-8 rounded-lg">
      <div className="mb-6">
        <p className="text-4xl font-bold text-gray-900">
          {formatINR(product.price)}
        </p>
      </div>

      <div className="mb-6">
        <p className={`text-lg font-semibold ${
          product.stock > 0 ? 'text-green-600' : 'text-red-600'
        }`}>
          {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
        </p>
      </div>

      {product.stock > 0 && (
        <>
          <QuantitySelector
            stock={product.stock}
            onQuantityChange={setQuantity}
          />

          <button
            onClick={handleAddToCart}
            className="w-full mt-8 bg-gray-900 text-white py-3 rounded font-bold text-lg hover:bg-gray-800 transition"
          >
            {isAdded ? '✓ Added to Cart' : 'Add to Cart'}
          </button>
        </>
      )}

      {product.stock === 0 && (
        <button disabled className="w-full mt-8 bg-gray-400 text-white py-3 rounded font-bold text-lg cursor-not-allowed">
          Out of Stock
        </button>
      )}
    </div>
  )
}
