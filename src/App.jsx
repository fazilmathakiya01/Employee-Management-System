import './App.css'
import Login from './Components/Auth/Login'
import AdminDashboard from './Components/DashBoard/AdminDashboard'
import EmployeeDashboard from './Components/DashBoard/EmployeeDashboard'
import { useState } from 'react'

function App() {
  const [user, setUser] = useState('')

  const handleLogin = (email, password) => {
    if (email === 'admin@me.com' && password === '123') {
      setUser('admin')
    } else if (email === 'user@me.com' && password === '123') {
      setUser('employee')
    } else {
      alert('Invalid Credentials')
    }
  }

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user === 'admin' ? <AdminDashboard />: <EmployeeDashboard/>}
    </>
  )
}

export default App
