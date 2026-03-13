export default function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-red-200"></div>
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-red-600 animate-spin"></div>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-red-600 mb-2">🩸 Loading Donors</p>
          <p className="text-gray-600">Fetching blood donor data...</p>
        </div>
      </div>
    </div>
  )
}
