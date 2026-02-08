import { useState } from "react"
import Login from "./Login"
import Register from "./Register"
import Todo from "./Todo"

function App() {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user")) || null
  })
  const [showRegister, setShowRegister] = useState(false)

  const handleLogin = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData))
    setUser(userData)
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    setUser(null)
  }

  const toggleRegister = () => setShowRegister(prev => !prev)

  return (
    <div>
      {!user ? (
        showRegister ? (
          <Register onRegister={handleLogin} toggleRegister={toggleRegister} />
        ) : (
          <Login onLogin={handleLogin} toggleRegister={toggleRegister} />
        )
      ) : (
        <Todo user={user} onLogout={handleLogout} />
      )}
    </div>
  )
}

export default App
