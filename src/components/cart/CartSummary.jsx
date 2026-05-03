import React from 'react'
import { useCart } from '../../context/CartContext'
import { products, formatINR } from '../../data/products'

export const CartSummary = () => {
  const { items } = useCart()

  const subtotal = items.reduce((sum, item) => {
    const product = products.find(p => p.id === item.productId)
    return sum + (product?.price || 0) * item.quantity
  }, 0)

  const tax = subtotal * 0.18
  const total = subtotal + tax

  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h3>

      <div className="space-y-3 mb-4 border-b border-gray-200 pb-4">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal:</span>
          <span className="font-semibold text-gray-900">{formatINR(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">GST (18%):</span>
          <span className="font-semibold text-gray-900">{formatINR(tax)}</span>
        </div>
      </div>

      <div className="flex justify-between mb-6">
        <span className="text-lg font-bold text-gray-900">Total:</span>
        <span className="text-2xl font-bold text-gray-900">{formatINR(total)}</span>
      </div>

      <button className="w-full bg-gray-900 text-white py-3 rounded font-bold hover:bg-gray-800 transition">
        Proceed to Checkout
      </button>
    </div>
  )
}
