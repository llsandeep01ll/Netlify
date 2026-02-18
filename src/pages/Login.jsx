import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../utils/db'
import '../styles/Auth.css'

function Login() {
  const navigate = useNavigate()
  
  // Login form state
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })
  const [error, setError] = useState('')

  console.log('Login component rendered')

  // Update form fields
  const handleChange = (e) => {
    console.log('Input changed:', e.target.name, e.target.value)
    const { name, value } = e.target
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }))
  }

  // Handle login submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    alert('Form submitted!')
    setError('')
    
    try {
      console.log('Attempting login with:', formData.username)
      const result = await loginUser(formData.username, formData.password)
      console.log('Login result:', result)
      
      if (result.success) {
        // Store user info and redirect
        localStorage.setItem('user', JSON.stringify(result.user))
        console.log('Navigating to /home')
        navigate('/home')
      }
    } catch (err) {
      console.error('Login error:', err)
      setError(err.error || 'Login failed. Please check your credentials.')
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>LOGIN</h1>
        <form onSubmit={handleSubmit}>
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
          {error && <p className="error">{error}</p>}
          <button type="submit" onClick={() => console.log('Button clicked!')}>
            SIGN IN
          </button>
        </form>
        <p className="link-text">
          Need an account? <span onClick={() => navigate('/register')}>Register here</span>
        </p>
      </div>
    </div>
  )
}

export default Login
