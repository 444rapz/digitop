import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../utils/api'

export default function RegisterPage() {
  const [form, setForm] = useState({ nama: '', email: '', password: '', konfirmasi: '' })
  const [err, setErr] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (form.password !== form.konfirmasi) return setErr('Password tidak cocok')
    if (form.password.length < 6) return setErr('Password minimal 6 karakter')
    setLoading(true)
    setErr('')
    try {
      await register(form.nama, form.email, form.password)
      setSuccess('Registrasi berhasil! Silakan login.')
      setTimeout(() => navigate('/login'), 1500)
    } catch (e) {
      setErr(e.response?.data?.error || 'Registrasi gagal')
    }
    setLoading(false)
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <h1>DigiTop</h1>
          <p>Buat akun baru</p>
        </div>
        {err && <div className="alert alert-error">{err}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <form onSubmit={submit}>
          <div className="form-group">
            <label>Nama Lengkap</label>
            <input type="text" name="nama" value={form.nama} onChange={handle} placeholder="Muhammad Rafi Teugeuh" required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handle} placeholder="email@kamu.com" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" value={form.password} onChange={handle} placeholder="Min. 6 karakter" required />
          </div>
          <div className="form-group">
            <label>Konfirmasi Password</label>
            <input type="password" name="konfirmasi" value={form.konfirmasi} onChange={handle} placeholder="Ulangi password" required />
          </div>
          <button type="submit" className="btn btn-orange btn-full" disabled={loading}>
            {loading ? 'Memproses...' : 'Daftar Sekarang'}
          </button>
        </form>
        <div className="auth-footer">
          Sudah punya akun? <Link to="/login">Masuk</Link>
        </div>
      </div>
    </div>
  )
}
