import { useState, useEffect } from 'react'
import { getStorageData } from '../../utils/storage'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts'
import { TrendingUp, MessageSquare, Star, Users } from 'lucide-react'

const Analytics = () => {
  const [analytics, setAnalytics] = useState({
    totalFeedback: 0,
    averageRating: 0,
    totalUsers: 0,
    ratingDistribution: [],
    categoryBreakdown: [],
    recentTrends: [],
  })

  useEffect(() => {
    loadAnalytics()
  }, [])

  const loadAnalytics = () => {
    const allFeedback = getStorageData('feedback', [])
    const allUsers = getStorageData('users', [])

    if (allFeedback.length === 0) {
      setAnalytics({
        totalFeedback: 0,
        averageRating: 0,
        totalUsers: allUsers.length,
        ratingDistribution: [],
        categoryBreakdown: [],
        recentTrends: [],
      })
      return
    }

    // Calculate average rating
    const totalRating = allFeedback.reduce((sum, f) => sum + parseInt(f.rating), 0)
    const avgRating = (totalRating / allFeedback.length).toFixed(1)

    // Rating distribution
    const ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
    allFeedback.forEach((f) => {
      ratingCounts[f.rating] = (ratingCounts[f.rating] || 0) + 1
    })

    const ratingDistribution = Object.entries(ratingCounts).map(([rating, count]) => ({
      rating: `${rating} Star${rating !== '1' ? 's' : ''}`,
      count,
    }))

    // Category breakdown
    const categoryCounts = {}
    allFeedback.forEach((f) => {
      const category = f.categoryName || 'Unknown'
      categoryCounts[category] = (categoryCounts[category] || 0) + 1
    })

    const categoryBreakdown = Object.entries(categoryCounts).map(([name, value]) => ({
      name,
      value,
    }))

    // Recent trends (last 7 days)
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
    const recentFeedback = allFeedback.filter((f) => new Date(f.createdAt) >= sevenDaysAgo)

    const trendsByDay = {}
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      trendsByDay[dateStr] = 0
    }

    recentFeedback.forEach((f) => {
      const dateStr = f.createdAt.split('T')[0]
      if (trendsByDay[dateStr] !== undefined) {
        trendsByDay[dateStr]++
      }
    })

    const recentTrends = Object.entries(trendsByDay).map(([date, count]) => ({
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      count,
    }))

    setAnalytics({
      totalFeedback: allFeedback.length,
      averageRating: avgRating,
      totalUsers: allUsers.length,
      ratingDistribution,
      categoryBreakdown,
      recentTrends,
    })
  }

  const COLORS = ['#0ea5e9', '#0284c7', '#0369a1', '#075985', '#0c4a6e']

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Total Feedback</p>
              <p className="text-3xl font-bold text-gray-800">{analytics.totalFeedback}</p>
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
              <p className="text-3xl font-bold text-gray-800">{analytics.averageRating}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Total Users</p>
              <p className="text-3xl font-bold text-gray-800">{analytics.totalUsers}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Trend</p>
              <p className="text-3xl font-bold text-gray-800">↑</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      {analytics.totalFeedback > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 card-shadow">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Rating Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics.ratingDistribution}>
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
                  data={analytics.categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {analytics.categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 card-shadow md:col-span-2">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Trends (Last 7 Days)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analytics.recentTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#0ea5e9" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl p-12 text-center card-shadow">
          <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-2">No Feedback Data</h3>
          <p className="text-gray-600">Analytics will appear here once students start submitting feedback.</p>
        </div>
      )}
    </div>
  )
}

export default Analytics

