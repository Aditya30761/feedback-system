import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle } from 'lucide-react'

const FeedbackForm = ({ categories, onSubmit }) => {
  const [formData, setFormData] = useState({
    categoryId: '',
    categoryName: '',
    categoryType: '',
    rating: '',
    feedback: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleCategoryChange = (e) => {
    const selectedCategory = categories.find((cat) => cat.id === e.target.value)
    setFormData({
      ...formData,
      categoryId: e.target.value,
      categoryName: selectedCategory?.name || '',
      categoryType: selectedCategory?.type || '',
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.categoryId || !formData.rating || !formData.feedback.trim()) {
      alert('Please fill in all fields')
      return
    }

    onSubmit(formData)
    setSubmitted(true)
    setFormData({
      categoryId: '',
      categoryName: '',
      categoryType: '',
      rating: '',
      feedback: '',
    })

    setTimeout(() => setSubmitted(false), 3000)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl p-8 text-center card-shadow"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">
          Feedback Submitted!
        </h3>
        <p className="text-gray-600">Thank you for your valuable feedback.</p>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-8 card-shadow"
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Submit Feedback</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Category
          </label>
          <select
            value={formData.categoryId}
            onChange={handleCategoryChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
            required
          >
            <option value="">Choose a category...</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Rating
          </label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                type="button"
                onClick={() => setFormData({ ...formData, rating: rating.toString() })}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                  formData.rating === rating.toString()
                    ? 'bg-primary-600 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {rating} {rating === 1 ? 'Star' : 'Stars'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Feedback
          </label>
          <textarea
            value={formData.feedback}
            onChange={(e) => setFormData({ ...formData, feedback: e.target.value })}
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition resize-none"
            placeholder="Share your thoughts, suggestions, or concerns..."
            required
          />
        </div>

        <button
          type="submit"
          className="w-full gradient-bg text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
        >
          <Send className="w-5 h-5" />
          Submit Feedback
        </button>
      </form>
    </motion.div>
  )
}

export default FeedbackForm

