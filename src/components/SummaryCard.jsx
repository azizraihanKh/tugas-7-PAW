
function SummaryCard({ title, count, description }) {
  return (
    <div className="summary-card">
      <p className="summary-title">{title}</p>
      <h2 className="summary-count">{count}</h2>
      <p className="summary-description">{description}</p>
    </div>
  )
}

export default SummaryCard
