'use client'

import { useRef } from 'react'

interface UploadCardProps {
  disabled?: boolean
  onFilesSelected: (files: File[]) => void
  title: string
  subtitle: string
  description: string
}

export default function UploadCard({
  disabled = false,
  onFilesSelected,
  title,
  subtitle,
  description
}: UploadCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    if (disabled) return

    const files = Array.from(e.dataTransfer.files)
    const pdfFiles = files.filter(file => file.type === 'application/pdf')
    
    if (pdfFiles.length === 0) {
      alert('Please upload PDF files only.')
      return
    }
    
    if (pdfFiles.length !== files.length) {
      alert('Some files were ignored. Only PDF files are supported.')
    }
    
    onFilesSelected(pdfFiles)
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
  }

  const handleClick = () => {
    if (disabled) return
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      const fileArray = Array.from(files)
      const pdfFiles = fileArray.filter(file => file.type === 'application/pdf')
      
      if (pdfFiles.length === 0) {
        alert('Please upload PDF files only.')
        return
      }
      
      if (pdfFiles.length !== fileArray.length) {
        alert('Some files were ignored. Only PDF files are supported.')
      }
      
      onFilesSelected(pdfFiles)
    }
  }

  return (
    <div
      className={`w-full bg-white rounded-3xl shadow-sm border-2 border-dashed border-gray-200 p-16 md:p-20 text-center cursor-pointer transition-all duration-300 hover:border-blue-300 hover:bg-blue-50/30 ${
        disabled ? 'opacity-50 cursor-not-allowed border-gray-100' : ''
      }`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onClick={handleClick}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf"
        multiple
        onChange={handleFileChange}
        className="hidden"
        disabled={disabled}
      />
      
      <div className={`w-20 h-20 md:w-24 md:h-24 rounded-3xl flex items-center justify-center mx-auto mb-8 ${
        disabled ? 'bg-gray-100 text-gray-400' : 'bg-blue-500 text-white'
      }`}>
        <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      </div>
      
      <h3 className={`text-2xl md:text-3xl font-semibold mb-4 ${
        disabled ? 'text-gray-400' : 'text-gray-800'
      }`}>
        {title}
      </h3>
      
      <p className={`text-lg md:text-xl mb-3 max-w-2xl mx-auto ${
        disabled ? 'text-gray-300' : 'text-gray-600'
      }`}>
        {subtitle}
      </p>
      
      <p className={`text-base font-medium ${
        disabled ? 'text-gray-300' : 'text-gray-500'
      }`}>
        {description}
      </p>
    </div>
  )
}
