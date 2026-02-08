import { useState } from "react"

function Login({ onLogin, toggleRegister }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (e) => {
    e.preventDefault()
    fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    })
      .then(res => res.json())
      .then(data => {
        if (data.token) onLogin(data.user)
        else alert(data.message)
      })
  }

  return (
    <div className="container mt-5">
      <h2 className="">Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button className="btn btn-primary">Login</button>
      </form>
      <p className="mt-3">
        Don’t have an account?{" "}
        <button className="btn btn-link p-0" onClick={toggleRegister}>
          Register
        </button>
      </p>
    </div>
  )
}

export default Login
