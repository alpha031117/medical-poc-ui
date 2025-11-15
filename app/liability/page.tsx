'use client'

import { useState } from 'react'
import AppLayout from '@/components/AppLayout'
import UploadCard from '@/components/UploadCard'
import ProcessingStatus from '@/components/ProcessingStatus'
import ReportReadyCard from '@/components/ReportReadyCard'
import Toast from '@/components/Toast'

// Liability analysis endpoint
const LIABILITY_WEBHOOK_URL = process.env.NEXT_PUBLIC_LIABILITY_WEBHOOK_URL || 'http://localhost:8000/medical/liability/analyze'

type UploadState = 'idle' | 'processing' | 'success'

export default function LiabilityPage() {
  const [uploadState, setUploadState] = useState<UploadState>('idle')
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [showToast, setShowToast] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])

  const handleFilesSelected = async (files: File[]) => {
    try {
      setError(null)
      setUploadState('processing')

      // Debug: Log files being uploaded
      console.log('🔍 DEBUG: Files selected:', files.map(f => ({ name: f.name, size: f.size, type: f.type })))

      // Create FormData for multiple file upload matching FastAPI endpoint
      const formData = new FormData()
      files.forEach((file) => {
        formData.append('files', file) // This matches List[UploadFile] = File(...) in your backend
        console.log(`📎 Added file to FormData: ${file.name} (${file.size} bytes)`)
      })
      setUploadedFiles(files)

      // Add download parameter as form data instead of query param
      formData.append('download', 'true')

      console.log('🌐 Making request to:', LIABILITY_WEBHOOK_URL)
      console.log('📋 FormData entries:')
      // Use Array.from to avoid TypeScript iteration issues
      Array.from(formData.entries()).forEach(([key, value]) => {
        if (value instanceof File) {
          console.log(`  ${key}: ${value.name} (${value.size} bytes, ${value.type})`)
        } else {
          console.log(`  ${key}: ${value}`)
        }
      })

      // Add extended timeout for large file processing
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 180000) // 3 minutes timeout
      
      const response = await fetch(LIABILITY_WEBHOOK_URL, {
        method: 'POST',
        body: formData,
        signal: controller.signal,
        // Don't set Content-Type header - let browser set it with boundary
      })
      
      clearTimeout(timeoutId)

      console.log('📡 Response status:', response.status, response.statusText)
      console.log('📡 Response headers:', Object.fromEntries(response.headers.entries()))

      if (!response.ok) {
        // Try to get error details from response
        let errorDetails = `${response.status} ${response.statusText}`
        try {
          const errorText = await response.text()
          console.log('❌ Error response body:', errorText)
          errorDetails += ` - ${errorText}`
        } catch (e) {
          console.log('❌ Could not read error response body')
        }
        throw new Error(`Upload failed: ${errorDetails}`)
      }

      // Your backend returns PDF directly as StreamingResponse
      const contentType = response.headers.get('content-type')
      console.log('📄 Response content-type:', contentType)
      
      if (contentType?.includes('application/pdf')) {
        console.log('✅ Received PDF response, creating blob...')
        // Direct PDF response - create blob URL for download
        const blob = await response.blob()
        const pdfUrl = URL.createObjectURL(blob)
        const fileName = `liability-assessment-${Date.now()}.pdf`
        
        console.log('✅ PDF blob created successfully:', { fileName, blobSize: blob.size })
        
        setDownloadUrl(pdfUrl)
        setFileName(fileName)
        setUploadState('success')
        setShowToast(true)
      } else {
        console.log('📄 Non-PDF response, trying to parse as JSON...')
        // Fallback for JSON response (if your backend changes)
        const responseText = await response.text()
        console.log('📄 Response text:', responseText)
        
        try {
          const data = JSON.parse(responseText)
          setDownloadUrl(data.pdfUrl)
          setFileName(data.fileName || 'liability-assessment.pdf')
          setUploadState('success')
          setShowToast(true)
        } catch (parseError) {
          console.log('❌ Failed to parse response as JSON:', parseError)
          throw new Error(`Unexpected response format: ${responseText.substring(0, 200)}...`)
        }
      }

    } catch (err) {
      console.error('❌ LIABILITY Upload error:', err)
      
      // Check for specific error types
      if (err instanceof DOMException && err.name === 'AbortError') {
        console.log('⏱️ Request timed out after 3 minutes')
        setError('Request timed out after 3 minutes. Your files might be too large or the server is taking too long to process.')
      } else if (err instanceof TypeError && err.message.includes('fetch')) {
        console.log('🌐 Network error detected. Testing backend connectivity...')
        
        // Test basic connectivity to backend
        try {
          const baseUrl = LIABILITY_WEBHOOK_URL.replace('/medical/liability/analyze', '')
          const testResponse = await fetch(`${baseUrl}/docs`, {
            method: 'GET',
          })
          console.log('🔍 Backend connectivity test:', testResponse.status)
          setError(`Network error: Cannot reach backend at ${LIABILITY_WEBHOOK_URL}. Is your backend running?`)
        } catch (testErr) {
          console.log('🔍 Backend connectivity test failed:', testErr)
          setError(`Backend connection failed. Please check if your FastAPI server is running on port 8000`)
        }
      } else {
        setError(`Upload failed: ${err instanceof Error ? err.message : 'Unknown error'}`)
      }
      
      setUploadState('idle')
    }
  }

  return (
    <AppLayout
      title="Liability Report Generator"
      subtitle="Upload your documents to generate a comprehensive liability analysis report"
    >
      <UploadCard
        disabled={uploadState === 'processing'}
        onFilesSelected={handleFilesSelected}
        title="Upload Documents"
        subtitle="Drag and drop your PDF files here, or click to browse"
        description="Supported format: PDF • Multiple files allowed"
      />

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      {uploadState === 'processing' && (
        <ProcessingStatus
          title="Processing Documents"
          message={`Analyzing ${uploadedFiles.length} document${uploadedFiles.length > 1 ? 's' : ''} and generating liability report…`}
        />
      )}

      {uploadState === 'success' && downloadUrl && fileName && (
        <ReportReadyCard
          fileName={fileName}
          downloadUrl={downloadUrl}
        />
      )}

      {showToast && (
        <Toast
          title="Success"
          message="Liability report generated successfully"
          onClose={() => setShowToast(false)}
        />
      )}
    </AppLayout>
  )
}
