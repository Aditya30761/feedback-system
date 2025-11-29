import { useState } from 'react'
import Sidebar from '../../components/Sidebar'
import FeedbackManagement from '../../components/admin/FeedbackManagement'
import Analytics from '../../components/admin/Analytics'
import UserManagement from '../../components/admin/UserManagement'
import CategoryManagement from '../../components/admin/CategoryManagement'

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('analytics')

  const sidebarItems = [
    { path: '/admin/dashboard', label: 'Analytics', icon: 'analytics' },
    { path: '/admin/dashboard', label: 'All Feedback', icon: 'feedback' },
    { path: '/admin/dashboard', label: 'Categories', icon: 'settings' },
    { path: '/admin/dashboard', label: 'Users', icon: 'users' },
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar items={sidebarItems} />
      <div className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Admin Dashboard
            </h1>
            <p className="text-gray-600">
              Manage feedback, users, and view analytics
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-6 border-b overflow-x-auto">
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-6 py-3 font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'analytics'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              Analytics
            </button>
            <button
              onClick={() => setActiveTab('feedback')}
              className={`px-6 py-3 font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'feedback'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              All Feedback
            </button>
            <button
              onClick={() => setActiveTab('categories')}
              className={`px-6 py-3 font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'categories'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              Categories
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-6 py-3 font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'users'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              Users
            </button>
          </div>

          {/* Content */}
          {activeTab === 'analytics' && <Analytics />}
          {activeTab === 'feedback' && <FeedbackManagement />}
          {activeTab === 'categories' && <CategoryManagement />}
          {activeTab === 'users' && <UserManagement />}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard

