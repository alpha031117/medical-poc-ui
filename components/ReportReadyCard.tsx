interface ReportReadyCardProps {
  fileName: string
  downloadUrl: string
}

export default function ReportReadyCard({ fileName, downloadUrl }: ReportReadyCardProps) {
  const handleDownload = () => {
    window.open(downloadUrl, '_blank')
  }

  const handleFileClick = () => {
    window.open(downloadUrl, '_blank')
  }

  return (
    <div className="w-full bg-white rounded-3xl shadow-lg border border-gray-100 p-12 md:p-16 mt-8">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-green-500 rounded-3xl flex items-center justify-center">
            <svg className="w-8 h-8 md:w-10 md:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        <div className="ml-8 flex-1">
          <h3 className="text-2xl md:text-3xl font-semibold text-gray-900">Document Ready</h3>
          <p className="text-lg md:text-xl text-gray-600 mt-3">Your report has been generated successfully</p>
          
          <div className="mt-8 bg-gray-50 rounded-3xl p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center">
              <div className="bg-red-500 text-white font-bold text-base px-6 py-4 rounded-2xl">
                PDF
              </div>
              <div className="ml-6">
                <p 
                  className="text-lg md:text-xl font-semibold text-gray-900 cursor-pointer hover:text-blue-600 transition-colors"
                  onClick={handleFileClick}
                >
                  {fileName}
                </p>
                <p className="text-base text-gray-500 mt-1">PDF Document</p>
              </div>
            </div>
            <button
              onClick={handleDownload}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-200 hover:shadow-lg text-lg"
            >
              Download
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
