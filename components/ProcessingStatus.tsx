interface ProcessingStatusProps {
  title: string
  message: string
}

export default function ProcessingStatus({ title, message }: ProcessingStatusProps) {
  return (
    <div className="w-full bg-white rounded-3xl shadow-lg border border-gray-100 p-12 md:p-16 mt-8">
      <div className="flex items-center justify-center">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <div className="ml-8">
          <h3 className="text-2xl md:text-3xl font-semibold text-gray-900">{title}</h3>
          <p className="text-lg md:text-xl text-gray-600 mt-3">{message}</p>
        </div>
      </div>
    </div>
  )
}
