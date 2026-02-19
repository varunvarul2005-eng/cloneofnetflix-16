import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signup } from '../utils/auth'
import Input from '../components/Input'
import Button from '../components/Button'
import Toast from '../components/Toast'

const Signup = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState(null)

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    try {
      signup({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password
      })
      
      setToast({ message: 'Signup successful! Redirecting to login...', type: 'success' })
      setTimeout(() => {
        navigate('/login')
      }, 1500)
    } catch (error) {
      setToast({ message: error.message || 'Signup failed. Please try again.', type: 'error' })
    } finally {
      setIsLoading(false)
    }
  }

  const isFormValid = formData.name.trim() && 
                      formData.email.trim() && 
                      validateEmail(formData.email) &&
                      formData.password.length >= 6 && 
                      formData.password === formData.confirmPassword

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
          <h2 className="text-white text-2xl font-semibold">Sign Up</h2>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-800/50 p-8 rounded-lg border border-gray-700">
          <div className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
              placeholder="Enter your full name"
              required
            />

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

            <Input
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              placeholder="Confirm your password"
              required
              showPasswordToggle
            />
          </div>

          <Button
            type="submit"
            className="w-full mt-6"
            disabled={!isFormValid}
            isLoading={isLoading}
          >
            Sign Up
          </Button>

          <p className="mt-6 text-center text-gray-400">
            Already have an account?{' '}
            <Link to="/login" className="text-netflix-red hover:text-red-700 font-semibold">
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Signup
