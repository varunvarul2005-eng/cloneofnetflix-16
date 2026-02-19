// Auth utility functions for localStorage

export const signup = (userData) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]')
  
  // Check if user already exists
  const existingUser = users.find(user => user.email === userData.email)
  if (existingUser) {
    throw new Error('User already exists with this email')
  }
  
  // Add new user
  users.push({
    id: Date.now().toString(),
    ...userData,
    createdAt: new Date().toISOString()
  })
  
  localStorage.setItem('users', JSON.stringify(users))
  return { success: true }
}

export const login = (email, password) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]')
  const user = users.find(u => u.email === email && u.password === password)
  
  if (!user) {
    throw new Error('Invalid email or password')
  }
  
  // Store login session
  localStorage.setItem('isLoggedIn', 'true')
  localStorage.setItem('currentUser', JSON.stringify({
    id: user.id,
    name: user.name,
    email: user.email
  }))
  
  return { success: true, user }
}

export const logout = () => {
  localStorage.removeItem('isLoggedIn')
  localStorage.removeItem('currentUser')
}

export const isAuthenticated = () => {
  return localStorage.getItem('isLoggedIn') === 'true'
}

export const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser')
  return user ? JSON.parse(user) : null
}
