import { useNavigate } from 'react-router-dom'

function PaymentFailed() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full text-center">
        <div className="flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mx-auto mb-6">
          <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Payment Failed</h1>
        <p className="text-gray-500 mb-8">
          Your payment could not be completed. This may be due to cancellation or a session timeout.
        </p>
        <button
          onClick={() => navigate('/')}
          className="cursor-pointer w-full bg-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-200"
        >
          Back to Courses
        </button>
      </div>
    </div>
  )
}

export default PaymentFailed
