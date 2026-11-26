
function ActivityFilter({ search, onSearchChange, filter, onFilterChange }) {
  return (
    <div className="activity-filter">
      <input
        type="text"
        placeholder="Cari kegiatan..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <select
        value={filter}
        onChange={(event) => onFilterChange(event.target.value)}
      >
        <option value="Semua">Semua Kegiatan</option>
        <option value="Belum Selesai">Belum Selesai</option>
        <option value="Selesai">Selesai</option>
      </select>
    </div>
  )
}

export default ActivityFilter
