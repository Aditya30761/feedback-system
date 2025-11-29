import { useState, useEffect } from 'react'
import { getStorageData } from '../../utils/storage'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, MessageSquare, Star } from 'lucide-react'

const FeedbackStats = ({ userId }) => {
  const [stats, setStats] = useState({
    totalFeedback: 0,
    averageRating: 0,
    ratingDistribution: [],
    categoryBreakdown: [],
  })

  useEffect(() => {
    loadStats()
  }, [userId])

  const loadStats = () => {
    const allFeedback = getStorageData('feedback', [])
    const userFeedback = allFeedback.filter((f) => f.studentId === userId)

    if (userFeedback.length === 0) {
      setStats({
        totalFeedback: 0,
        averageRating: 0,
        ratingDistribution: [],
        categoryBreakdown: [],
      })
      return
    }

    // Calculate average rating
    const totalRating = userFeedback.reduce((sum, f) => sum + parseInt(f.rating), 0)
    const avgRating = (totalRating / userFeedback.length).toFixed(1)

    // Rating distribution
    const ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
    userFeedback.forEach((f) => {
      ratingCounts[f.rating] = (ratingCounts[f.rating] || 0) + 1
    })

    const ratingDistribution = Object.entries(ratingCounts).map(([rating, count]) => ({
      rating: `${rating} Star${rating !== '1' ? 's' : ''}`,
      count,
    }))

    // Category breakdown
    const categoryCounts = {}
    userFeedback.forEach((f) => {
      const category = f.categoryName || 'Unknown'
      categoryCounts[category] = (categoryCounts[category] || 0) + 1
    })

    const categoryBreakdown = Object.entries(categoryCounts).map(([name, value]) => ({
      name,
      value,
    }))

    setStats({
      totalFeedback: userFeedback.length,
      averageRating: avgRating,
      ratingDistribution,
      categoryBreakdown,
    })
  }

  const COLORS = ['#0ea5e9', '#0284c7', '#0369a1', '#075985', '#0c4a6e']

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Total Feedback</p>
              <p className="text-3xl font-bold text-gray-800">{stats.totalFeedback}</p>
            </div>
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-primary-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Average Rating</p>
              <p className="text-3xl font-bold text-gray-800">{stats.averageRating}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Trend</p>
              <p className="text-3xl font-bold text-gray-800">↑</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      {stats.totalFeedback > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 card-shadow">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Rating Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stats.ratingDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="rating" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#0ea5e9" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 card-shadow">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Category Breakdown</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stats.categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {stats.categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl p-12 text-center card-shadow">
          <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-2">No Feedback Yet</h3>
          <p className="text-gray-600">Start submitting feedback to see your statistics here.</p>
        </div>
      )}
    </div>
  )
}

export default FeedbackStats

