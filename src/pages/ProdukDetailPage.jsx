import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { getProdukById, deleteProduk, getKategori, updateProduk } from '../utils/api'

const ICONS = { 'Voucher Game': '🎮', 'Top-Up E-Wallet': '💳', 'Pulsa & Data': '📱', 'Streaming': '🎬' }

export default function ProdukDetailPage({ user, onLogout }) {
  const { id } = useParams()
  const [produk, setProduk] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notif, setNotif] = useState('')
  const [notifType, setNotifType] = useState('success')
  const [showEditModal, setShowEditModal] = useState(false)
  const [kategoriList, setKategoriList] = useState([])
  const [editForm, setEditForm] = useState({})
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()

  const isAdmin = user?.role === 'admin'

  useEffect(() => {
    getProdukById(id)
      .then(r => {
        setProduk(r.data.data)
        setEditForm(r.data.data)
      })
      .catch(() => navigate('/katalog'))
      .finally(() => setLoading(false))
  }, [id])

  useEffect(() => {
    if (isAdmin) getKategori().then(r => setKategoriList(r.data.data))
  }, [isAdmin])

  const showNotif = (msg, type = 'success') => {
    setNotif(msg)
    setNotifType(type)
    setTimeout(() => setNotif(''), 3000)
  }

  const handleBeli = () => {
    if (!user) { navigate('/login'); return }
    showNotif('✅ Produk berhasil ditambahkan ke keranjang!')
  }

  const handleHapus = async () => {
    if (!window.confirm(`Hapus produk "${produk.nama}"?`)) return
    try {
      await deleteProduk(produk.id)
      navigate('/katalog')
    } catch (e) {
      showNotif('❌ Gagal menghapus produk', 'error')
    }
  }

  const handleEdit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await updateProduk(produk.id, editForm)
      const res = await getProdukById(produk.id)
      setProduk(res.data.data)
      setShowEditModal(false)
      showNotif('✅ Produk berhasil diupdate!')
    } catch (e) {
      showNotif('❌ Gagal mengupdate produk', 'error')
    }
    setSaving(false)
  }

  const formatHarga = (n) => 'Rp ' + Number(n).toLocaleString('id-ID')

  if (loading) return <><Navbar user={user} onLogout={onLogout}/><div className="loading">Memuat...</div></>
  if (!produk) return null

  return (
    <>
      <Navbar user={user} onLogout={onLogout} />
      <div className="container" style={{ paddingTop: 32, paddingBottom: 40 }}>
        <div className="breadcrumb">
          <Link to="/">Beranda</Link><span>›</span>
          <Link to="/katalog">Katalog</Link><span>›</span>
          {produk.nama}
        </div>

        {notif && (
          <div className={`alert alert-${notifType === 'error' ? 'error' : 'success'}`}>{notif}</div>
        )}

        {/* ADMIN BADGE */}
        {isAdmin && (
          <div style={{ background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 10, padding: '10px 16px', marginBottom: 20, fontSize: 14, color: '#c2410c', display: 'flex', alignItems: 'center', gap: 8 }}>
            🔧 <strong>Mode Admin</strong> — Kamu bisa mengedit atau menghapus produk ini
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'start' }}>
          {/* KIRI: Gambar */}
          <div className="card">
            <div style={{ height: 280, background: 'linear-gradient(135deg, #1a2744, #2d4080)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80 }}>
              {ICONS[produk.kategori_nama] || '📦'}
            </div>
          </div>

          {/* KANAN: Info */}
          <div>
            <span className="tag">{produk.kategori_nama}</span>
            <h1 style={{ fontSize: 26, fontWeight: 700, color: '#1a2744', margin: '12px 0 8px' }}>{produk.nama}</h1>
            <div className="price-big" style={{ marginBottom: 16 }}>{formatHarga(produk.harga)}</div>
            <p style={{ color: '#6b7280', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>
              {produk.deskripsi || 'Tidak ada deskripsi.'}
            </p>

            <div style={{ background: '#f8fafc', borderRadius: 10, padding: 16, marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 8 }}>
                <span style={{ color: '#6b7280' }}>Stok tersedia</span>
                <span style={{ fontWeight: 600, color: produk.stok > 0 ? '#166534' : '#991b1b' }}>
                  {produk.stok > 0 ? `${produk.stok} unit` : 'Habis'}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                <span style={{ color: '#6b7280' }}>Status</span>
                <span className={`badge badge-${produk.status}`}>{produk.status}</span>
              </div>
            </div>

            {/* ===== TOMBOL SESUAI ROLE ===== */}
            {isAdmin ? (
              // ADMIN: Edit & Hapus
              <div style={{ display: 'flex', gap: 12 }}>
                <button
                  className="btn btn-primary"
                  style={{ flex: 1, padding: '13px', fontSize: 15, fontWeight: 600 }}
                  onClick={() => setShowEditModal(true)}
                >
                  ✏️ Edit Produk
                </button>
                <button
                  className="btn btn-danger"
                  style={{ flex: 1, padding: '13px', fontSize: 15, fontWeight: 600 }}
                  onClick={handleHapus}
                >
                  🗑️ Hapus Produk
                </button>
              </div>
            ) : (
              // KONSUMEN: Beli Sekarang
              <>
                <button
                  className="btn btn-orange btn-full"
                  style={{ padding: '14px', fontSize: 16, fontWeight: 600 }}
                  onClick={handleBeli}
                  disabled={produk.stok === 0 || produk.status === 'nonaktif'}
                >
                  {produk.stok === 0 ? 'Stok Habis' : '🛒 Beli Sekarang'}
                </button>
                {!user && (
                  <p style={{ textAlign: 'center', fontSize: 13, color: '#6b7280', marginTop: 12 }}>
                    <Link to="/login" style={{ color: '#FF6B35', fontWeight: 600 }}>Login</Link> terlebih dahulu untuk membeli
                  </p>
                )}
              </>
            )}

            {/* Admin juga bisa ke admin panel */}
            {isAdmin && (
              <a
                href="http://localhost/digitop/backend/controllers/admin.php?page=produk"
                target="_blank"
                rel="noreferrer"
                style={{ display: 'block', textAlign: 'center', marginTop: 12, fontSize: 13, color: '#6b7280', textDecoration: 'none' }}
              >
                → Kelola semua produk di Admin Panel
              </a>
            )}
          </div>
        </div>
      </div>

      {/* MODAL EDIT */}
      {showEditModal && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h3>✏️ Edit Produk</h3>
            <form onSubmit={handleEdit}>
              <div className="form-group">
                <label>Nama Produk *</label>
                <input type="text" value={editForm.nama || ''} onChange={e => setEditForm({...editForm, nama: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Kategori *</label>
                <select value={editForm.kategori_id || ''} onChange={e => setEditForm({...editForm, kategori_id: e.target.value})} required>
                  {kategoriList.map(k => <option key={k.id} value={k.id}>{k.nama}</option>)}
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="form-group">
                  <label>Harga *</label>
                  <input type="number" value={editForm.harga || ''} onChange={e => setEditForm({...editForm, harga: e.target.value})} required min="1" />
                </div>
                <div className="form-group">
                  <label>Stok</label>
                  <input type="number" value={editForm.stok || 0} onChange={e => setEditForm({...editForm, stok: e.target.value})} min="0" />
                </div>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select value={editForm.status || 'aktif'} onChange={e => setEditForm({...editForm, status: e.target.value})}>
                  <option value="aktif">Aktif</option>
                  <option value="nonaktif">Nonaktif</option>
                </select>
              </div>
              <div className="form-group">
                <label>Deskripsi</label>
                <textarea value={editForm.deskripsi || ''} onChange={e => setEditForm({...editForm, deskripsi: e.target.value})} />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowEditModal(false)}>Batal</button>
                <button type="submit" className="btn btn-orange" disabled={saving}>{saving ? 'Menyimpan...' : 'Simpan'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}