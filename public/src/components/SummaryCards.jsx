export default function SummaryCards({ summary }) {
  const cards = [
    { key: 'total', label: 'Total Bahan', value: summary.total, className: 'total' },
    { key: 'aman', label: 'Stok Aman', value: summary.aman, className: 'aman' },
    { key: 'menipis', label: 'Stok Menipis', value: summary.menipis, className: 'menipis' },
    { key: 'habis', label: 'Stok Habis', value: summary.habis, className: 'habis' },
  ]

  return (
    <section className="summary">
      {cards.map((card) => (
        <div key={card.key} className={`summary-card ${card.className}`}>
          <span className="summary-number">{card.value}</span>
          <span className="summary-label">{card.label}</span>
        </div>
      ))}
    </section>
  )
}