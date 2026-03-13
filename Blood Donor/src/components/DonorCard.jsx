export default function DonorCard({ donor, requested, onRequest }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="bg-gradient-to-r from-red-100 to-pink-100 p-4 border-b-4 border-red-300">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-800">{donor.name}</h3>
            <p className="text-gray-600 text-sm">{donor.email}</p>
          </div>
          <div className="text-3xl font-bold text-red-600">{donor.bloodGroup}</div>
        </div>
      </div>

      <div className="p-4">
        {/* City */}
        <div className="mb-3 flex items-center gap-2">
          <span className="text-lg">📍</span>
          <span className="text-gray-700">{donor.city}</span>
        </div>

        {/* Availability */}
        <div className="mb-4 flex items-center gap-2">
          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full ${
            donor.availability 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            <span className={donor.availability ? '✅' : '❌'}></span>
            {donor.availability ? 'Available' : 'Not Available'}
          </span>
        </div>

        {/* Phone */}
        <div className="mb-4 text-sm text-gray-600">
          <span className="text-lg">📞</span> {donor.phone}
        </div>

        {/* Request Button */}
        <button
          onClick={onRequest}
          disabled={requested || !donor.availability}
          className={`w-full py-2 px-4 rounded-lg font-semibold transition-all duration-300 ${
            requested
              ? 'bg-green-500 text-white cursor-default hover:bg-green-500'
              : donor.availability
              ? 'bg-red-500 text-white hover:bg-red-600 active:scale-95'
              : 'bg-gray-300 text-gray-600 cursor-not-allowed'
          }`}
        >
          {requested ? '✅ Request Sent' : donor.availability ? '🩸 Request Help' : 'Unavailable'}
        </button>
      </div>
    </div>
  )
}
