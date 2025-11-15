'use client'

import { useState } from 'react'
import AppLayout from '@/components/AppLayout'
import UploadCard from '@/components/UploadCard'
import ProcessingStatus from '@/components/ProcessingStatus'
import ReportReadyCard from '@/components/ReportReadyCard'
import Toast from '@/components/Toast'

// Medical Summary endpoint
const MEDICAL_WEBHOOK_URL = process.env.NEXT_PUBLIC_MEDICAL_WEBHOOK_URL || 'http://localhost:8000/medical/consensus/analyze'

type UploadState = 'idle' | 'processing' | 'success'

export default function MedicalPage() {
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
      setUploadedFiles(files)

      console.log('🔍 MEDICAL DEBUG: Files selected:', files.map(f => ({ name: f.name, size: f.size, type: f.type })))

      // Create FormData for multiple file upload matching FastAPI endpoint
      const formData = new FormData()
      
      // Add files using 'files' parameter name to match List[UploadFile] = File(...)
      files.forEach((file) => {
        formData.append('files', file)
        console.log(`📎 Added file to FormData: ${file.name} (${file.size} bytes)`)
      })

      // Add the download parameter as form data (not query param)
      formData.append('download', 'true')

      console.log('🌐 Making request to:', MEDICAL_WEBHOOK_URL)
      console.log('📋 FormData entries:')
      // Use Array.from to avoid TypeScript iteration issues
      Array.from(formData.entries()).forEach(([key, value]) => {
        if (value instanceof File) {
          console.log(`  ${key}: ${value.name} (${value.size} bytes, ${value.type})`)
        } else {
          console.log(`  ${key}: ${value}`)
        }
      })

      // Make the request with extended timeout for large file processing
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 180000) // 3 minutes timeout
      
      console.log('⏱️ Starting request with 3 minute timeout...')
      const startTime = Date.now()
      
      const response = await fetch(MEDICAL_WEBHOOK_URL, {
        method: 'POST',
        body: formData,
        mode: 'cors',
        signal: controller.signal,
        // Let browser handle Content-Type for multipart/form-data
      })
      
      clearTimeout(timeoutId)
      
      const endTime = Date.now()
      console.log(`✅ Request completed in ${endTime - startTime}ms`)
      console.log('📡 Response received:', {
        status: response.status,
        statusText: response.statusText,
        headers: Object.fromEntries(response.headers.entries()),
        url: response.url,
        redirected: response.redirected
      })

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

      // Check if response is a PDF (direct download) or JSON
      const contentType = response.headers.get('content-type')
      console.log('📄 Response content-type:', contentType)
      
      if (contentType?.includes('application/pdf')) {
        console.log('✅ Received PDF response, creating blob...')
        // Direct PDF response - create blob URL for download
        const blob = await response.blob()
        const pdfUrl = URL.createObjectURL(blob)
        const fileName = `medical-consensus-report-${Date.now()}.pdf`
        
        console.log('✅ PDF blob created successfully:', { fileName, blobSize: blob.size })
        
        setDownloadUrl(pdfUrl)
        setFileName(fileName)
        setUploadState('success')
        setShowToast(true)
      } else {
        console.log('📄 Non-PDF response, trying to parse as JSON...')
        // JSON response with download URL
        const responseText = await response.text()
        console.log('📄 Response text:', responseText)
        
        try {
          const data = JSON.parse(responseText)
          setDownloadUrl(data.pdfUrl || data.url)
          setFileName(data.fileName || data.filename || 'medical-consensus-report.pdf')
          setUploadState('success')
          setShowToast(true)
        } catch (parseError) {
          console.log('❌ Failed to parse response as JSON:', parseError)
          throw new Error(`Unexpected response format: ${responseText.substring(0, 200)}...`)
        }
      }

    } catch (err) {
      console.error('❌ MEDICAL Upload error:', err)
      
      // Check for specific error types
      if (err instanceof DOMException && err.name === 'AbortError') {
        console.log('⏱️ Request timed out after 3 minutes')
        setError('Request timed out after 3 minutes. Your file might be too large or the server is taking too long to process.')
      } else if (err instanceof TypeError && err.message.includes('fetch')) {
        console.log('🌐 Network/CORS error detected')
        setError(`Connection failed: This is likely a CORS issue. Please ensure your FastAPI server has CORS middleware configured to allow requests from http://localhost:3000`)
      } else {
        setError(`Upload failed: ${err instanceof Error ? err.message : 'Unknown error'}`)
      }
      
      setUploadState('idle')
    }
  }

  return (
    <AppLayout
      title="Medical Summary & Consensus Report"
      subtitle="Upload your medical documents to generate a comprehensive summary and consensus report"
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
          message={`Analyzing ${uploadedFiles.length} document${uploadedFiles.length > 1 ? 's' : ''} and generating medical summary report…`}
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
          message="Medical summary report generated successfully"
          onClose={() => setShowToast(false)}
        />
      )}
    </AppLayout>
  )
}
