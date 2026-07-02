import { useState, useEffect } from 'react'

const KATEGORI_OPTIONS = [
  'Bahan Utama',
  'Kuah/Kaldu',
  'Topping',
  'Pelengkap',
  'Bumbu',
  'Minuman',
  'Lainnya',
]

const EMPTY_FORM = {
  nama: '',
  kategori: '',
  jumlahStok: '',
  satuan: '',
  hargaSatuan: '',
  stokMinimum: '',
  keterangan: '',
}

export default function ItemFormModal({
  isOpen,
  editingItem,
  onClose,
  onSave,
  onDelete,
}) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [error, setError] = useState('')

  // Setiap kali modal dibuka, isi form sesuai item yang diedit (atau kosong jika tambah baru)
  useEffect(() => {
    if (isOpen) {
      if (editingItem) {
        setForm({
          nama: editingItem.nama,
          kategori: editingItem.kategori,
          jumlahStok: editingItem.jumlahStok,
          satuan: editingItem.satuan,
          hargaSatuan: editingItem.hargaSatuan,
          stokMinimum: editingItem.stokMinimum,
          keterangan: editingItem.keterangan || '',
        })
      } else {
        setForm(EMPTY_FORM)
      }
      setError('')
    }
  }, [isOpen, editingItem])

  if (!isOpen) return null

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.nama.trim() || !form.kategori || form.jumlahStok === '' || !form.satuan.trim()) {
      setError('Nama, kategori, jumlah stok, dan satuan wajib diisi.')
      return
    }

    const payload = {
      ...(editingItem ? { id: editingItem.id } : {}),
      nama: form.nama.trim(),
      kategori: form.kategori,
      jumlahStok: parseFloat(form.jumlahStok) || 0,
      satuan: form.satuan.trim(),
      hargaSatuan: parseFloat(form.hargaSatuan) || 0,
      stokMinimum: parseFloat(form.stokMinimum) || 0,
      keterangan: form.keterangan.trim(),
    }

    onSave(payload)
  }

  const handleDelete = () => {
    if (editingItem && confirm(`Hapus "${editingItem.nama}" dari inventori?`)) {
      onDelete(editingItem.id)
    }
  }

  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{editingItem ? 'Edit Bahan' : 'Tambah Bahan'}</h2>
          <button className="btn-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <form className="modal-body" onSubmit={handleSubmit}>
          {error && (
            <p style={{ color: '#c62828', fontSize: '13px', marginBottom: '12px' }}>
              {error}
            </p>
          )}

          <div className="form-group">
            <label htmlFor="nama">Nama Bahan *</label>
            <input
              id="nama"
              type="text"
              placeholder="Contoh: Mie Ramen Segar"
              value={form.nama}
              onChange={handleChange('nama')}
            />
          </div>

          <div className="form-group">
            <label htmlFor="kategori">Kategori *</label>
            <select
              id="kategori"
              value={form.kategori}
              onChange={handleChange('kategori')}
            >
              <option value="">-- Pilih Kategori --</option>
              {KATEGORI_OPTIONS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="jumlahStok">Jumlah Stok *</label>
              <input
                id="jumlahStok"
                type="number"
                step="0.01"
                min="0"
                placeholder="0"
                value={form.jumlahStok}
                onChange={handleChange('jumlahStok')}
              />
            </div>
            <div className="form-group">
              <label htmlFor="satuan">Satuan *</label>
              <input
                id="satuan"
                type="text"
                placeholder="kg, liter, pcs"
                value={form.satuan}
                onChange={handleChange('satuan')}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="hargaSatuan">Harga per Satuan (Rp)</label>
              <input
                id="hargaSatuan"
                type="number"
                step="1"
                min="0"
                placeholder="0"
                value={form.hargaSatuan}
                onChange={handleChange('hargaSatuan')}
              />
            </div>
            <div className="form-group">
              <label htmlFor="stokMinimum">Stok Minimum</label>
              <input
                id="stokMinimum"
                type="number"
                step="0.01"
                min="0"
                placeholder="0"
                value={form.stokMinimum}
                onChange={handleChange('stokMinimum')}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="keterangan">Keterangan (opsional)</label>
            <textarea
              id="keterangan"
              rows={2}
              placeholder="Catatan tambahan..."
              value={form.keterangan}
              onChange={handleChange('keterangan')}
            />
          </div>

          <div className="modal-footer">
            {editingItem && (
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDelete}
              >
                Hapus Bahan
              </button>
            )}
            <div className="modal-footer-right">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Batal
              </button>
              <button type="submit" className="btn btn-primary">
                Simpan
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}