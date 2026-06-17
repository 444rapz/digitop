import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { getKategori, getProduk } from '../utils/api'

const ICONS = { 'Voucher Game': '🎮', 'Top-Up E-Wallet': '💳', 'Pulsa & Data': '📱', 'Streaming': '🎬' }

export default function KatalogPage({ user, onLogout }) {
  const [searchParams] = useSearchParams()
  const [kategori, setKategori] = useState([])
  const [produk, setProduk] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeKategori, setActiveKategori] = useState(searchParams.get('kategori_id') || '')
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    getKategori().then(r => setKategori(r.data.data))
  }, [])

  useEffect(() => {
    setLoading(true)
    const params = { status: 'aktif' }
    if (activeKategori) params.kategori_id = activeKategori
    if (search) params.search = search
    getProduk(params)
      .then(r => setProduk(r.data.data))
      .finally(() => setLoading(false))
  }, [activeKategori, search])

  const formatHarga = (n) => 'Rp ' + Number(n).toLocaleString('id-ID')

  return (
    <>
      <Navbar user={user} onLogout={onLogout} />
      <div className="container" style={{ paddingTop: 32, paddingBottom: 40 }}>
        <div className="breadcrumb">
          <Link to="/">Beranda</Link><span>›</span> Katalog Produk
        </div>
        <h2 className="section-title">Katalog Produk</h2>

        {/* SEARCH */}
        <div className="filter-bar">
          <div className="search-bar" style={{ flex: 1 }}>
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Cari produk..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: 44, height: 42, borderRadius: 8, border: '1.5px solid #e5e7eb', width: '100%', fontSize: 14, outline: 'none' }}
            />
          </div>
        </div>

        {/* KATEGORI FILTER */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24 }}>
          <button
            className={`btn btn-sm ${!activeKategori ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setActiveKategori('')}
          >Semua</button>
          {kategori.map(k => (
            <button
              key={k.id}
              className={`btn btn-sm ${activeKategori == k.id ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setActiveKategori(k.id)}
            >{ICONS[k.nama] || '🏷️'} {k.nama}</button>
          ))}
        </div>

        {/* PRODUK */}
        {loading ? (
          <div className="loading">Memuat produk...</div>
        ) : produk.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">📭</div>
            <p>Produk tidak ditemukan</p>
          </div>
        ) : (
          <>
            <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 16 }}>{produk.length} produk ditemukan</p>
            <div className="product-grid">
              {produk.map(p => (
                <div key={p.id} className="product-card" onClick={() => navigate(`/produk/${p.id}`)}>
                  <div className="product-card-img">{ICONS[p.kategori_nama] || '📦'}</div>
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
          </>
        )}
      </div>
    </>
  )
}
