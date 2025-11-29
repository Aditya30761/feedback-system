import { useState, useEffect } from 'react'
import { getStorageData, deleteStorageItem, setStorageData } from '../../utils/storage'
import { Trash2, Search, Users as UsersIcon, Shield, User } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

const UserManagement = () => {
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState('all')
  const { user: currentUser } = useAuth()

  useEffect(() => {
    loadUsers()
  }, [])

  useEffect(() => {
    filterUsers()
  }, [searchTerm, filterRole, users])

  const loadUsers = () => {
    const allUsers = getStorageData('users', [])
    // Remove passwords from display
    const usersWithoutPasswords = allUsers.map(({ password, ...user }) => user)
    setUsers(usersWithoutPasswords)
  }

  const filterUsers = () => {
    let filtered = [...users]

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (u) =>
          u.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          u.email?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Role filter
    if (filterRole !== 'all') {
      filtered = filtered.filter((u) => u.role === filterRole)
    }

    setFilteredUsers(filtered)
  }

  const handleDelete = (id) => {
    if (id === currentUser.id) {
      alert('You cannot delete your own account')
      return
    }

    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      deleteStorageItem('users', id)
      // Also remove from currentUser if it was deleted
      const currentUserData = localStorage.getItem('currentUser')
      if (currentUserData) {
        const parsed = JSON.parse(currentUserData)
        if (parsed.id === id) {
          localStorage.removeItem('currentUser')
        }
      }
      loadUsers()
    }
  }

  const getRoleIcon = (role) => {
    return role === 'Admin' ? (
      <Shield className="w-5 h-5 text-purple-600" />
    ) : (
      <User className="w-5 h-5 text-blue-600" />
    )
  }

  const getRoleBadge = (role) => {
    return role === 'Admin' ? (
      <span className="px-2 py-1 text-xs font-semibold rounded bg-purple-100 text-purple-700">
        Admin
      </span>
    ) : (
      <span className="px-2 py-1 text-xs font-semibold rounded bg-blue-100 text-blue-700">
        Student
      </span>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Total Users</p>
              <p className="text-3xl font-bold text-gray-800">{users.length}</p>
            </div>
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <UsersIcon className="w-6 h-6 text-primary-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Admins</p>
              <p className="text-3xl font-bold text-gray-800">
                {users.filter((u) => u.role === 'Admin').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Students</p>
              <p className="text-3xl font-bold text-gray-800">
                {users.filter((u) => u.role === 'Student').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            />
          </div>

          <div>
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            >
              <option value="all">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="Student">Student</option>
            </select>
          </div>
        </div>
      </div>

      {/* Users List */}
      <div className="bg-white rounded-xl p-6 card-shadow">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          All Users ({filteredUsers.length})
        </h2>

        {filteredUsers.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No users found.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    {getRoleIcon(user.role)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{user.name}</h3>
                    <p className="text-sm text-gray-600">{user.email}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      Joined: {new Date(user.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {getRoleBadge(user.role)}
                  {user.id !== currentUser.id && (
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                      title="Delete user"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                  {user.id === currentUser.id && (
                    <span className="text-xs text-gray-500">Current User</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default UserManagement

