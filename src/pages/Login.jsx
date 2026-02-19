import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../utils/auth'
import Input from '../components/Input'
import Button from '../components/Button'
import Toast from '../components/Toast'

const Login = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState(null)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    try {
      login(formData.email.trim(), formData.password)
      
      if (formData.rememberMe) {
        localStorage.setItem('rememberMe', 'true')
      }
      
      setToast({ message: 'Login successful! Redirecting...', type: 'success' })
      setTimeout(() => {
        navigate('/dashboard')
      }, 1000)
    } catch (error) {
      setToast({ message: error.message || 'Invalid email or password', type: 'error' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-netflix-black flex items-center justify-center px-4 py-12">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-netflix-red text-5xl font-bold mb-2">NETFLIX</h1>
          <h2 className="text-white text-2xl font-semibold">Sign In</h2>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-800/50 p-8 rounded-lg border border-gray-700">
          <div className="space-y-4">
            <Input
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="Enter your email"
              required
            />

            <Input
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              placeholder="Enter your password"
              required
              showPasswordToggle
            />
          </div>

          <div className="flex items-center justify-between mt-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="w-4 h-4 text-netflix-red bg-gray-700 border-gray-600 rounded focus:ring-netflix-red"
              />
              <span className="ml-2 text-sm text-gray-300">Remember me</span>
            </label>
            <Link to="#" className="text-sm text-gray-400 hover:text-netflix-red transition-colors">
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            className="w-full mt-6"
            isLoading={isLoading}
          >
            Sign In
          </Button>

          <p className="mt-6 text-center text-gray-400">
            New to Netflix?{' '}
            <Link to="/signup" className="text-netflix-red hover:text-red-700 font-semibold">
              Sign up now
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login
