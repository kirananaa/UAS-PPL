import { getStatusStok } from '../hooks/useInventory.js'

const STATUS_CONFIG = {
  aman: { label: 'Stok Aman', className: 'badge-aman' },
  menipis: { label: 'Stok Menipis', className: 'badge-menipis' },
  habis: { label: 'Stok Habis', className: 'badge-habis' },
}

export default function StatusBadge({ item }) {
  const status = getStatusStok(item)
  const config = STATUS_CONFIG[status]

  return <span className={`badge ${config.className}`}>{config.label}</span>
}