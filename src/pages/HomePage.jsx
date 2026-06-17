import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { getKategori, getProduk } from '../utils/api'

const CATEGORY_ICONS = { 'Voucher Game': '🎮', 'Top-Up E-Wallet': '💳', 'Pulsa & Data': '📱', 'Streaming': '🎬' }

export default function HomePage({ user, onLogout }) {
  const [kategori, setKategori] = useState([])
  const [produk, setProduk] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    Promise.all([getKategori(), getProduk({ status: 'aktif' })])
      .then(([k, p]) => { setKategori(k.data.data); setProduk(p.data.data) })
      .finally(() => setLoading(false))
  }, [])

  const formatHarga = (n) => 'Rp ' + Number(n).toLocaleString('id-ID')

  return (
    <>
      <Navbar user={user} onLogout={onLogout} />

      {/* HERO */}
      <div className="hero">
        <h1>Produk Digital & Top-Up Terlengkap 🚀</h1>
        <p>Voucher game, top-up e-wallet, pulsa, dan streaming — semua ada di sini!</p>
        <div className="hero-btns">
          <Link to="/katalog" className="btn btn-orange">Lihat Katalog</Link>
          {!user && <Link to="/register" className="btn btn-outline" style={{color:'white',borderColor:'rgba(255,255,255,0.5)'}}>Daftar Gratis</Link>}
        </div>
      </div>

      <div className="container">
        {/* KATEGORI */}
        <div className="section">
          <div className="section-title">Kategori Produk</div>
          {loading ? <div className="loading">Memuat...</div> : (
            <div className="category-grid">
              {kategori.map(k => (
                <div key={k.id} className="category-chip" onClick={() => navigate(`/katalog?kategori_id=${k.id}`)}>
                  <div className="category-chip-icon">{CATEGORY_ICONS[k.nama] || '🏷️'}</div>
                  <div className="category-chip-name">{k.nama}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* PRODUK POPULER */}
        <div className="section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div className="section-title" style={{ margin: 0 }}>Produk Populer</div>
            <Link to="/katalog" style={{ color: '#FF6B35', fontSize: 14, textDecoration: 'none', fontWeight: 500 }}>Lihat Semua →</Link>
          </div>
          {loading ? <div className="loading">Memuat...</div> : (
            <div className="product-grid">
              {produk.slice(0, 8).map(p => (
                <div key={p.id} className="product-card" onClick={() => navigate(`/produk/${p.id}`)}>
                  <div className="product-card-img">
                    {CATEGORY_ICONS[p.kategori_nama] || '📦'}
                  </div>
                  <div className="product-card-body">
                    <div className="product-card-category">{p.kategori_nama}</div>
                    <div className="product-card-name">{p.nama}</div>
                    <div className="product-card-price">{formatHarga(p.harga)}</div>
                  </div>
                  <div className="product-card-footer">
                    <button className="btn btn-orange btn-full btn-sm">Beli Sekarang</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ background: '#1a2744', color: 'rgba(255,255,255,0.6)', textAlign: 'center', padding: '24px', marginTop: 40, fontSize: 14 }}>
        <strong style={{ color: '#FF6B35' }}>DigiTop</strong> — Sistem Informasi Penjualan Produk Digital & Top-Up © 2024
      </footer>
    </>
  )
}
