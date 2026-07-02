import StatusBadge from './StatusBadge.jsx'

function formatRupiah(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value || 0)
}

function formatAngka(value) {
  return Number.isInteger(value) ? value : value.toFixed(2)
}

export default function InventoryTable({ items, onEdit }) {
  if (items.length === 0) {
    return (
      <section className="table-wrapper">
        <p className="empty-state">
          Belum ada data bahan yang cocok. Coba ubah pencarian/filter, atau
          klik "+ Tambah Bahan" untuk menambahkan data baru.
        </p>
      </section>
    )
  }

  return (
    <section className="table-wrapper">
      <table className="inventory-table">
        <thead>
          <tr>
            <th>Nama Bahan</th>
            <th>Kategori</th>
            <th>Jumlah Stok</th>
            <th>Harga Satuan</th>
            <th>Stok Minimum</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td data-label="Nama Bahan">
                <div className="item-nama">{item.nama}</div>
                {item.keterangan && (
                  <div className="item-keterangan">{item.keterangan}</div>
                )}
              </td>
              <td data-label="Kategori">{item.kategori}</td>
              <td data-label="Jumlah Stok">
                {formatAngka(item.jumlahStok)} {item.satuan}
              </td>
              <td data-label="Harga Satuan">
                {formatRupiah(item.hargaSatuan)} / {item.satuan}
              </td>
              <td data-label="Stok Minimum">
                {formatAngka(item.stokMinimum)} {item.satuan}
              </td>
              <td data-label="Status">
                <StatusBadge item={item} />
              </td>
              <td data-label="Aksi">
                <button
                  className="btn-icon"
                  title="Edit"
                  onClick={() => onEdit(item)}
                >
                  ✏️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}