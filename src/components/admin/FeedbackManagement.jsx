import { useState, useEffect } from 'react'
import { getStorageData, deleteStorageItem } from '../../utils/storage'
import { Trash2, Search, Filter } from 'lucide-react'

const FeedbackManagement = () => {
  const [feedback, setFeedback] = useState([])
  const [filteredFeedback, setFilteredFeedback] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [filterRating, setFilterRating] = useState('all')

  useEffect(() => {
    loadFeedback()
  }, [])

  useEffect(() => {
    filterFeedback()
  }, [searchTerm, filterCategory, filterRating, feedback])

  const loadFeedback = () => {
    const allFeedback = getStorageData('feedback', [])
    setFeedback(allFeedback.reverse()) // Most recent first
  }

  const filterFeedback = () => {
    let filtered = [...feedback]

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (f) =>
          f.studentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          f.feedback?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          f.categoryName?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Category filter
    if (filterCategory !== 'all') {
      filtered = filtered.filter((f) => f.categoryId === filterCategory)
    }

    // Rating filter
    if (filterRating !== 'all') {
      filtered = filtered.filter((f) => f.rating === filterRating)
    }

    setFilteredFeedback(filtered)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this feedback?')) {
      deleteStorageItem('feedback', id)
      loadFeedback()
    }
  }

  const categories = getStorageData('feedbackCategories', [])

  const getRatingColor = (rating) => {
    const ratingNum = parseInt(rating)
    if (ratingNum >= 4) return 'text-green-600 bg-green-50'
    if (ratingNum === 3) return 'text-yellow-600 bg-yellow-50'
    return 'text-red-600 bg-red-50'
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search feedback..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            />
          </div>

          <div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={filterRating}
              onChange={(e) => setFilterRating(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            >
              <option value="all">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>
        </div>
      </div>

      {/* Feedback List */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          All Feedback ({filteredFeedback.length})
        </h2>

        {filteredFeedback.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No feedback found.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredFeedback.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-800">{item.studentName}</h3>
                      <span className="px-2 py-1 text-xs font-semibold rounded bg-primary-100 text-primary-700">
                        {item.categoryName}
                      </span>
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded ${getRatingColor(
                          item.rating
                        )}`}
                      >
                        {item.rating} {item.rating === '1' ? 'Star' : 'Stars'}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{item.feedback}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                    title="Delete feedback"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default FeedbackManagement

