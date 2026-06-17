import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import HomePage from './pages/HomePage'
import KatalogPage from './pages/KatalogPage'
import ProdukDetailPage from './pages/ProdukDetailPage'
import './index.css'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) setUser(JSON.parse(savedUser))
    setLoading(false)
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
    localStorage.setItem('api_key', userData.api_key)
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('api_key')
  }

  if (loading) return <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh',fontSize:18,color:'#1a2744'}}>Loading...</div>

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={!user ? <LoginPage onLogin={handleLogin}/> : <Navigate to="/"/>} />
        <Route path="/register" element={!user ? <RegisterPage/> : <Navigate to="/"/>} />
        <Route path="/" element={<HomePage user={user} onLogout={handleLogout}/>} />
        <Route path="/katalog" element={<KatalogPage user={user} onLogout={handleLogout}/>} />
        <Route path="/produk/:id" element={<ProdukDetailPage user={user} onLogout={handleLogout}/>} />
        <Route path="*" element={<Navigate to="/"/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
