// Utility functions for localStorage management

export const getStorageData = (key, defaultValue = []) => {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : defaultValue
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error)
    return defaultValue
  }
}

export const setStorageData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data))
    return true
  } catch (error) {
    console.error(`Error writing ${key} to localStorage:`, error)
    return false
  }
}

export const addStorageItem = (key, item) => {
  const data = getStorageData(key, [])
  const newItem = {
    ...item,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  data.push(newItem)
  setStorageData(key, data)
  return newItem
}

export const updateStorageItem = (key, id, updates) => {
  const data = getStorageData(key, [])
  const index = data.findIndex((item) => item.id === id)
  if (index !== -1) {
    data[index] = { ...data[index], ...updates }
    setStorageData(key, data)
    return data[index]
  }
  return null
}

export const deleteStorageItem = (key, id) => {
  const data = getStorageData(key, [])
  const filtered = data.filter((item) => item.id !== id)
  setStorageData(key, filtered)
  return true
}

// Initialize default data if needed
export const initializeStorage = () => {
  // Initialize users if empty
  const users = getStorageData('users', [])
  if (users.length === 0) {
    // Create a default admin user
    const defaultAdmin = {
      id: '1',
      name: 'Admin',
      email: 'admin@feedback.com',
      password: 'admin123',
      role: 'Admin',
      createdAt: new Date().toISOString(),
    }
    setStorageData('users', [defaultAdmin])
  }

  // Initialize feedback categories if empty
  const categories = getStorageData('feedbackCategories', [])
  if (categories.length === 0) {
    const defaultCategories = [
      { id: '1', name: 'Courses', type: 'course' },
      { id: '2', name: 'Instructors', type: 'instructor' },
      { id: '3', name: 'Institutional Services', type: 'service' },
    ]
    setStorageData('feedbackCategories', defaultCategories)
  }

  // Initialize feedback if empty
  if (!localStorage.getItem('feedback')) {
    setStorageData('feedback', [])
  }
}

