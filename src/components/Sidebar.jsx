import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { LogOut, LayoutDashboard, MessageSquare, BarChart3, Users, Settings } from 'lucide-react'

const Sidebar = ({ items }) => {
  const location = useLocation()
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const iconMap = {
    dashboard: LayoutDashboard,
    feedback: MessageSquare,
    analytics: BarChart3,
    users: Users,
    settings: Settings,
  }

  return (
    <div className="w-64 bg-white h-screen fixed left-0 top-0 shadow-lg flex flex-col">
      {/* Logo/Header */}
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold text-primary-600">Feedback System</h2>
        <p className="text-sm text-gray-500 mt-1">{user?.name}</p>
        <span className="inline-block mt-2 px-2 py-1 text-xs font-semibold rounded bg-primary-100 text-primary-700">
          {user?.role}
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {items.map((item) => {
            const Icon = iconMap[item.icon] || LayoutDashboard
            const isActive = location.pathname === item.path

            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-primary-50 text-primary-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar

