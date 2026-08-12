import './Login.css'
import { useState } from 'react'

function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = () => {
    if (!username || !password) {
      alert('Please enter username and password')
      return
    }

    alert('Login successful!')

    onLogin()
  }

  return (
    <div className="login-page">

      <div className="login-card">

        <div className="login-icon">
          👤
        </div>

        <h1>Welcome Back</h1>

        <p className="login-subtitle">
          Login to Customer Management System
        </p>

        <label>Username</label>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <p className="login-note">
          Customer Management System
        </p>

      </div>

    </div>
  )
}

export default Login