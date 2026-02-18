import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerUser } from '../utils/db'
import '../styles/Auth.css'

function Registration() {
  const navigate = useNavigate()
  
  // Form state
  const [formData, setFormData] = useState({
    user_id: '',
    username: '',
    password: '',
    email: '',
    phone: ''
  })
  const [error, setError] = useState('')

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }))
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    try {
      await registerUser(formData)
      // Registration successful, redirect to login
      navigate('/login')
    } catch (err) {
      setError(err.error || 'Registration failed. Please try again.')
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>REGISTER</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="user_id"
            placeholder="User ID"
            value={formData.user_id}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit">REGISTER</button>
        </form>
        <p className="link-text">
          Already have an account? <span onClick={() => navigate('/login')}>Login here</span>
        </p>
      </div>
    </div>
  )
}

export default Registration
