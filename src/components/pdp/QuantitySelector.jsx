import React, { useState } from 'react'

export const QuantitySelector = ({ stock, onQuantityChange }) => {
  const [quantity, setQuantity] = useState(1)

  const handleChange = (newQuantity) => {
    if (newQuantity > 0 && newQuantity <= stock) {
      setQuantity(newQuantity)
      onQuantityChange(newQuantity)
    }
  }

  return (
    <div className="flex items-center gap-4">
      <label htmlFor="quantity" className="font-semibold text-gray-900">
        Quantity:
      </label>
      <div className="flex items-center border border-gray-300 rounded">
        <button
          onClick={() => handleChange(quantity - 1)}
          disabled={quantity <= 1}
          className="px-3 py-2 text-gray-600 disabled:text-gray-400"
        >
          −
        </button>
        <input
          id="quantity"
          type="number"
          value={quantity}
          onChange={(e) => handleChange(parseInt(e.target.value) || 1)}
          min="1"
          max={stock}
          className="w-12 text-center border-l border-r border-gray-300 py-2"
        />
        <button
          onClick={() => handleChange(quantity + 1)}
          disabled={quantity >= stock}
          className="px-3 py-2 text-gray-600 disabled:text-gray-400"
        >
          +
        </button>
      </div>
    </div>
  )
}
