import React from 'react'
import { useCart } from '../../context/CartContext'
import { products, formatINR } from '../../data/products'

export const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart()
  const product = products.find(p => p.id === item.productId)

  if (!product) return null

  const total = product.price * item.quantity

  return (
    <div className="flex gap-4 py-4 border-b border-gray-200">
      <img
        src={product.image}
        alt={product.name}
        className="w-20 h-20 object-cover rounded"
      />

      <div className="flex-1">
        <h3 className="font-semibold text-gray-900">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-2">
          {formatINR(product.price)} each
        </p>

        <div className="flex items-center gap-2 mb-2">
          <button
            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
            className="px-2 py-1 bg-gray-200 rounded text-sm"
          >
            −
          </button>
          <span className="px-3">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
            className="px-2 py-1 bg-gray-200 rounded text-sm"
          >
            +
          </button>
        </div>

        <button
          onClick={() => removeFromCart(item.productId)}
          className="text-red-600 text-sm hover:underline font-medium"
        >
          Remove
        </button>
      </div>

      <div className="text-right">
        <p className="font-bold text-gray-900">{formatINR(total)}</p>
      </div>
    </div>
  )
}
