import React, { useState, useEffect } from 'react'
import { generateProductDescription } from '../../utils/api'
import { LoadingSpinner } from '../shared/LoadingSpinner'

export const DescriptionSection = ({ product }) => {
  const [description, setDescription] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchDescription = async () => {
      setLoading(true)
      setError(null)

      const result = await generateProductDescription(product.name, product.category)

      if (result) {
        setDescription(result)
      } else {
        setError('Could not load AI description')
        setDescription(product.baseDescription)
      }

      setLoading(false)
    }

    fetchDescription()
  }, [product.id])

  if (loading) {
    return <LoadingSpinner message="Loading product description..." />
  }

  return (
    <div className="prose prose-sm max-w-none">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
      {error && (
        <p className="text-sm text-amber-600 mb-4">
          {error} (showing default description)
        </p>
      )}
      <p className="text-gray-700 leading-relaxed">
        {description || product.baseDescription}
      </p>
    </div>
  )
}
