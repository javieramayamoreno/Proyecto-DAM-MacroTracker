import { Link, useNavigate } from 'react-router-dom'
import { useState, useContext } from 'react'
import AuthContext from '../context/AuthContext'

import macroRight from '../assets/images/macroRight.png'
import '../styles/SignIn.css'
import API from '../api/api'
import { toast } from 'react-toastify'

function SignIn() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const { login } = useContext(AuthContext)

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await API.post('/auth/login', form)
      const { token, user } = res.data

      login(user, token) //sets context state and localStorage

      toast.success('Login successful!')
      navigate('/')
    } catch (error) {
      console.error(error)
      toast.error('Login failed')
    }
  }

  return (
    <div className="signin-container">
      <div className="signin-card">
        <img src={macroRight} alt="Macro Tracker" className="signin-image" />

        <h1 className="signin-title">Let’s Get Your Goals,</h1>
        <p className="signin-subtitle">Track With Ease</p>

        <form className="signin-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button className="signin-button" type="submit">
            Sign In
          </button>
        </form>

        <div className="signin-footer">
          Don’t have an account? <Link to="/sign-up">Sign Up</Link>
        </div>
      </div>
    </div>
  )
}

export default SignIn
