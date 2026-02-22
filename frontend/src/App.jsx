import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import PaymentSuccess from './pages/PaymentSuccess'
import PaymentFailed from './pages/PaymentFailed'

function CourseList() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [payingCourseId, setPayingCourseId] = useState(null)

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:5000/api/courses')
      const data = await response.json()

      if (data.success) {
        setCourses(data.data)
      } else {
        setError('Failed to fetch courses')
      }
    } catch (err) {
      setError('Error connecting to server: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handlePurchase = async (courseId) => {
    try {
      setPayingCourseId(courseId)

      const response = await fetch('http://localhost:5000/api/payment/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId }),
      })

      if (!response.ok) {
        throw new Error('Failed to initiate payment')
      }

      const paymentData = await response.json()

      // Dynamically create and submit form to eSewa
      const form = document.createElement('form')
      form.method = 'POST'
      form.action = paymentData.payment_url

      const fields = [
        'amount',
        'tax_amount',
        'total_amount',
        'transaction_uuid',
        'product_code',
        'product_service_charge',
        'product_delivery_charge',
        'success_url',
        'failure_url',
        'signed_field_names',
        'signature',
      ]

      fields.forEach((field) => {
        const input = document.createElement('input')
        input.type = 'hidden'
        input.name = field
        input.value = paymentData[field]
        form.appendChild(input)
      })

      document.body.appendChild(form)
      form.submit()
    } catch (err) {
      console.error('Payment error:', err)
      setPayingCourseId(null)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 text-lg">Loading courses...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <p className="text-red-600 text-lg font-semibold">Error</p>
          <p className="text-red-500 mt-2">{error}</p>
          <button
            onClick={fetchCourses}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-800">📚 Course Library</h1>
          <p className="text-gray-600 mt-1">Discover and purchase amazing courses</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {courses.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-xl">No courses available at the moment</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {courses.map((course) => (
              <div
                key={course._id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
              >
                {/* Course Image */}
                <div className="h-64 overflow-hidden bg-gray-200">
                  <img
                    src={course.imageUrl}
                    alt={course.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x400?text=No+Image'
                    }}
                  />
                </div>

                {/* Course Details */}
                <div className="p-4 flex-grow flex flex-col">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                    {course.name}
                  </h3>

                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl font-bold text-blue-600">
                        NPR {course.price}
                      </span>
                      {course.purchased === 1 && (
                        <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded">
                          Purchased
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => handlePurchase(course._id)}
                      disabled={course.purchased === 1 || payingCourseId === course._id}
                      className={`cursor-pointer w-full py-2 px-4 rounded-lg font-semibold transition-colors duration-200 ${
                        course.purchased === 1
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : payingCourseId === course._id
                          ? 'bg-blue-400 text-white cursor-not-allowed'
                          : 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800'
                      }`}
                    >
                      {course.purchased === 1
                        ? 'Already Purchased'
                        : payingCourseId === course._id
                        ? 'Redirecting...'
                        : 'Purchase Now'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white mt-16 py-6 shadow-inner">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>Total Courses: {courses.length}</p>
        </div>
      </footer>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<CourseList />} />
      <Route path="/payment-success" element={<PaymentSuccess />} />
      <Route path="/payment-failed" element={<PaymentFailed />} />
    </Routes>
  )
}

export default App
