import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'
import Lamp from './Lamp'
import Doll from './Doll'
import './Auth.css'

export default function Auth({ setPage, handleGuestLogin }) {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [lampOn, setLampOn] = useState(false)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    // Auto-trigger lamp after a short delay
    const timer = setTimeout(() => {
      setShowForm(true)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  const handleToggle = () => {
    setLampOn(!lampOn)
  }

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)
      
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      
      if (error) {
        // Handle specific error cases
        if (error.status === 400) {
          alert('Invalid email or password. Please try again.')
        } else if (error.message?.includes('Invalid API key')) {
          alert('Invalid Supabase credentials. Please check your .env file.')
        } else {
          alert(error.error_description || error.message || 'Login failed. Please try again.')
        }
        throw error
      }
      
      // Success - session is automatically handled by Supabase
      if (data.session) {
        // Login successful, no need to alert - the app will navigate automatically
      }
    } catch (error) {
      // Error already handled above
      console.error('Login error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="lamp-auth-container">
      <div className="lamp-container-wrapper">
        <div className="lamp-with-doll">
          <Lamp isOn={lampOn} onToggle={handleToggle} showForm={showForm} />
          <Doll onClick={handleToggle} />
        </div>
        
        <div className={`login-form ${lampOn ? 'active' : ''}`}>
          <h2>Welcome Back</h2>
          {loading ? (
            <div className="loading-message">
              <div className="spinner"></div>
              <p>Signing you in...</p>
            </div>
          ) : (
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="login-btn">Login</button>
              <div className="form-footer">
                <button 
                  type="button" 
                  onClick={handleGuestLogin} 
                  className="forgot-link"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginRight: '1rem' }}
                >
                  Continue as Guest
                </button>
                <button 
                  type="button" 
                  onClick={() => setPage('signup')} 
                  className="forgot-link"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                  Create Account
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
