import './Login.scss'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      await login(email, password)
      navigate('/alta')
    } catch (error) {
      setError(error.message)
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <h1 className="login-card__title">Admin Login</h1>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-form__label" htmlFor="email">
            Email
          </label>

          <input
            className="login-form__input"
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />

          <label className="login-form__label" htmlFor="password">
            Password
          </label>

          <input
            className="login-form__input"
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          {error && (
            <p className="login-form__error">
              {error}
            </p>
          )}

          <button className="login-form__button" type="submit">
            Login
          </button>
        </form>
      </section>
    </main>
  )
}

export default Login
