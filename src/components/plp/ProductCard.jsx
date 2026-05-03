import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { formatINR } from '../../data/products'

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product.id, 1)
    alert('Added to cart!')
  }

  return (
    <Link to={`/products/${product.id}`} className="group">
      <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
        <div className="relative overflow-hidden bg-gray-100 aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition"
          />
        </div>
        <div className="p-4">
          <p className="text-sm text-gray-500 mb-1">{product.category}</p>
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
            {product.name}
          </h3>
          <div className="flex justify-between items-center">
            <p className="text-lg font-bold text-gray-900">
              {formatINR(product.price)}
            </p>
            <p className="text-sm text-gray-600">
              {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </p>
          </div>
          {product.stock > 0 && (
            <button
              onClick={handleAddToCart}
              className="w-full mt-4 bg-gray-900 text-white py-2 rounded font-medium hover:bg-gray-800 transition"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </Link>
  )
}
