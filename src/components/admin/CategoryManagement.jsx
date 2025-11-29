import { useState, useEffect } from 'react'
import { getStorageData, addStorageItem, deleteStorageItem, setStorageData } from '../../utils/storage'
import { Plus, Trash2, Edit2, Save, X } from 'lucide-react'
import { motion } from 'framer-motion'

const CategoryManagement = () => {
  const [categories, setCategories] = useState([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({ name: '', type: 'course' })

  useEffect(() => {
    loadCategories()
  }, [])

  const loadCategories = () => {
    const cats = getStorageData('feedbackCategories', [])
    setCategories(cats)
  }

  const handleAdd = (e) => {
    e.preventDefault()
    if (!formData.name.trim()) {
      alert('Please enter a category name')
      return
    }

    addStorageItem('feedbackCategories', {
      name: formData.name,
      type: formData.type,
    })

    setFormData({ name: '', type: 'course' })
    setShowAddForm(false)
    loadCategories()
  }

  const handleEdit = (category) => {
    setEditingId(category.id)
    setFormData({ name: category.name, type: category.type })
  }

  const handleSave = (id) => {
    if (!formData.name.trim()) {
      alert('Please enter a category name')
      return
    }

    const allCategories = getStorageData('feedbackCategories', [])
    const updated = allCategories.map((cat) =>
      cat.id === id ? { ...cat, name: formData.name, type: formData.type } : cat
    )
    setStorageData('feedbackCategories', updated)

    setEditingId(null)
    setFormData({ name: '', type: 'course' })
    loadCategories()
  }

  const handleCancel = () => {
    setEditingId(null)
    setFormData({ name: '', type: 'course' })
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this category? This will not delete associated feedback.')) {
      deleteStorageItem('feedbackCategories', id)
      loadCategories()
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 card-shadow">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Feedback Categories</h2>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
          >
            <Plus className="w-5 h-5" />
            Add Category
          </button>
        </div>

        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200"
          >
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  placeholder="e.g., Mathematics, Dr. Smith, Library Services"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                >
                  <option value="course">Course</option>
                  <option value="instructor">Instructor</option>
                  <option value="service">Service</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                >
                  Add Category
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false)
                    setFormData({ name: '', type: 'course' })
                  }}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        )}

        <div className="space-y-3">
          {categories.length === 0 ? (
            <p className="text-gray-600 text-center py-8">No categories yet. Add one to get started.</p>
          ) : (
            categories.map((category) => (
              <div
                key={category.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              >
                {editingId === category.id ? (
                  <div className="flex-1 flex items-center gap-4">
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                    />
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                    >
                      <option value="course">Course</option>
                      <option value="instructor">Instructor</option>
                      <option value="service">Service</option>
                    </select>
                    <button
                      onClick={() => handleSave(category.id)}
                      className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                    >
                      <Save className="w-5 h-5" />
                    </button>
                    <button
                      onClick={handleCancel}
                      className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <>
                    <div>
                      <h3 className="font-semibold text-gray-800">{category.name}</h3>
                      <p className="text-sm text-gray-500 capitalize">{category.type}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(category)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      >
                        <Edit2 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(category.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default CategoryManagement

