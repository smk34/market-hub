import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { CartItem } from './CartItem'
import { CartSummary } from './CartSummary'

export const CartSidebar = () => {
  const { items, clearCart } = useCart()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          {items.length === 0 ? (
            <div className="bg-white p-8 rounded-lg text-center">
              <p className="text-gray-600 mb-4">Your cart is empty</p>
              <Link to="/products" className="text-blue-600 hover:underline font-medium">
                Continue shopping
              </Link>
            </div>
          ) : (
            <div className="bg-white rounded-lg p-6">
              {items.map(item => (
                <CartItem key={item.productId} item={item} />
              ))}
              <button
                onClick={clearCart}
                className="mt-6 text-red-600 hover:underline font-medium text-sm"
              >
                Clear Cart
              </button>
            </div>
          )}
        </div>

        {/* Summary */}
        {items.length > 0 && (
          <div>
            <CartSummary />
          </div>
        )}
      </div>
    </div>
  )
}
