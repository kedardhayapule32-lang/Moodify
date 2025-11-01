import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'
import Lamp from './Lamp'
import Doll from './Doll'
import './Auth.css'

export default function SignUp({ setPage }) {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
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

  const handleSignUp = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)
      
      const { data, error } = await supabase.auth.signUp({ 
        email, 
        password, 
        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
          }
        }
      })
      
      if (error) {
        if (error.message?.includes('Invalid API key')) {
          alert('Invalid Supabase credentials. Please check your .env file.')
        } else if (error.message?.includes('User already registered')) {
          alert('An account with this email already exists. Please sign in instead.')
        } else {
          alert(error.error_description || error.message || 'Sign up failed. Please try again.')
        }
        throw error
      }
      
      if (data.user) {
        alert('Account created! Check your email for the confirmation link (if email confirmation is enabled).')
      }
    } catch (error) {
      console.error('Sign up error:', error)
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
          <h2>Create Account</h2>
          {loading ? (
            <div className="loading-message">
              <div className="spinner"></div>
              <p>Creating your account...</p>
            </div>
          ) : (
            <form onSubmit={handleSignUp}>
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  id="firstName"
                  type="text"
                  placeholder="Enter your first name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  id="lastName"
                  type="text"
                  placeholder="Enter your last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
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
                  placeholder="Enter your password (min 6 characters)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />
              </div>
              <button type="submit" className="login-btn">Sign Up</button>
              <div className="form-footer">
                <button 
                  type="button" 
                  onClick={() => setPage('login')} 
                  className="forgot-link"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                  Already have an account? Sign In
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
