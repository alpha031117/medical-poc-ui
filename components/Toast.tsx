'use client'

import { useEffect, useState } from 'react'

interface ToastProps {
  message: string
  title?: string
  variant?: 'success' | 'error'
  onClose: () => void
  duration?: number
}

export default function Toast({ 
  message, 
  title = 'Success', 
  variant = 'success', 
  onClose, 
  duration = 4000 
}: ToastProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Trigger animation
    setIsVisible(true)
    
    // Auto dismiss
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(onClose, 300) // Wait for fade out animation
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  const bgColor = variant === 'success' ? 'bg-green-50' : 'bg-red-50'
  const borderColor = variant === 'success' ? 'border-green-200' : 'border-red-200'
  const iconColor = variant === 'success' ? 'text-green-600' : 'text-red-600'
  const titleColor = variant === 'success' ? 'text-green-800' : 'text-red-800'
  const messageColor = variant === 'success' ? 'text-green-700' : 'text-red-700'

  return (
    <div className={`fixed bottom-4 right-4 z-50 transition-all duration-300 ${
      isVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
    }`}>
      <div className={`${bgColor} ${borderColor} border rounded-lg shadow-lg p-4 max-w-sm`}>
        <div className="flex items-start">
          <div className="flex-shrink-0">
            {variant === 'success' ? (
              <svg className={`w-5 h-5 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className={`w-5 h-5 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </div>
          <div className="ml-3 flex-1">
            <h4 className={`text-sm font-medium ${titleColor}`}>{title}</h4>
            <p className={`text-sm mt-1 ${messageColor}`}>{message}</p>
          </div>
          <button
            onClick={() => {
              setIsVisible(false)
              setTimeout(onClose, 300)
            }}
            className={`ml-4 ${iconColor} hover:opacity-70`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
