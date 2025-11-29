import { useState, useEffect } from 'react'
import Sidebar from '../../components/Sidebar'
import FeedbackForm from '../../components/student/FeedbackForm'
import FeedbackStats from '../../components/student/FeedbackStats'
import { getStorageData, addStorageItem } from '../../utils/storage'
import { useAuth } from '../../contexts/AuthContext'

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('submit')
  const [feedbackCategories, setFeedbackCategories] = useState([])
  const { user } = useAuth()

  useEffect(() => {
    loadCategories()
  }, [])

  const loadCategories = () => {
    const categories = getStorageData('feedbackCategories', [])
    setFeedbackCategories(categories)
  }

  const handleFeedbackSubmit = (feedbackData) => {
    const newFeedback = addStorageItem('feedback', {
      ...feedbackData,
      studentId: user.id,
      studentName: user.name,
    })
    return newFeedback
  }

  const sidebarItems = [
    { path: '/student/dashboard', label: 'Submit Feedback', icon: 'feedback' },
    { path: '/student/dashboard', label: 'View Statistics', icon: 'analytics' },
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar items={sidebarItems} />
      <div className="flex-1 ml-64 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Student Dashboard
            </h1>
            <p className="text-gray-600">
              Submit feedback and view your feedback statistics
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-6 border-b">
            <button
              onClick={() => setActiveTab('submit')}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === 'submit'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              Submit Feedback
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === 'stats'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              My Statistics
            </button>
          </div>

          {/* Content */}
          {activeTab === 'submit' && (
            <FeedbackForm
              categories={feedbackCategories}
              onSubmit={handleFeedbackSubmit}
            />
          )}

          {activeTab === 'stats' && <FeedbackStats userId={user.id} />}
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard

