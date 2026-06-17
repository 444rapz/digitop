import { Link, useNavigate } from 'react-router-dom'
import { logout } from '../utils/api'

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate()

  const handleLogout = async () => {
    try { await logout() } catch {}
    onLogout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">DigiTop</Link>
      <div className="navbar-links">
        <Link to="/">Beranda</Link>
        <Link to="/katalog">Katalog</Link>
        {user ? (
          <>
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>Halo, {user.nama.split(' ')[0]}!</span>
            <button className="btn-nav btn-logout" onClick={handleLogout}>Keluar</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn-nav btn-login">Masuk</Link>
            <Link to="/register" className="btn-nav btn-register">Daftar</Link>
          </>
        )}
      </div>
    </nav>
  )
}
