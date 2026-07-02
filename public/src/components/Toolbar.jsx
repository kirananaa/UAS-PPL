export default function Toolbar({
  searchQuery,
  setSearchQuery,
  filterStatus,
  setFilterStatus,
  onTambah,
}) {
  return (
    <section className="toolbar">
      <input
        type="text"
        className="search-input"
        placeholder="🔍 Cari bahan atau kategori..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <select
        className="filter-select"
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
      >
        <option value="semua">Semua Status</option>
        <option value="aman">Stok Aman</option>
        <option value="menipis">Stok Menipis</option>
        <option value="habis">Stok Habis</option>
      </select>

      <button className="btn btn-primary" onClick={onTambah}>
        + Tambah Bahan
      </button>
    </section>
  )
}