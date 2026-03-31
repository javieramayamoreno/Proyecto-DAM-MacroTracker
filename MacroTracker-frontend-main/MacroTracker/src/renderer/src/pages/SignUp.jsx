import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import macroRight from '../assets/images/macroRight.png'
import '../styles/SignIn.css'
import API from '../api/api'
import { toast } from 'react-toastify'

function SignUp() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    lastname: '',
    username: '',
    email: '',
    password: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await API.post('/auth/register', form)
      console.log('Registration successful:', res.data)
      toast.success('Account created successfully!')
      navigate('/sign-in')
    } catch (error) {
      console.error(error)
      toast.error('Error during registration.')
    }
  }

  return (
    <div className="signin-container">
      <div className="signin-card">
        <img src={macroRight} alt="Macro Tracker" className="signin-image" />

        <h1 className="signin-title">Create Account</h1>
        <p className="signin-subtitle">Start tracking your nutrition smarter</p>

        <form className="signin-form" onSubmit={handleSubmit}>
          <div className="input-row">
            <div className="input-group">
              <label htmlFor="name">First Name</label>
              <input
                id="name"
                type="text"
                placeholder="John"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="input-group">
              <label htmlFor="lastname">Last Name</label>
              <input
                id="lastname"
                type="text"
                placeholder="Doe"
                value={form.lastname}
                onChange={(e) => setForm({ ...form, lastname: e.target.value })}
              />
            </div>
          </div>

          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            placeholder="john_doe"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />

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
            Sign Up
          </button>
        </form>

        <div className="signin-footer">
          Already have an account? <Link to="/sign-in">Sign In</Link>
        </div>
      </div>
    </div>
  )
}

export default SignUp
