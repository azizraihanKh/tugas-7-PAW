
function ActivityCard({ activity, onToggle, onEdit, onDelete }) {
  return (
    <div className={`activity-card ${activity.completed ? 'completed' : ''}`}>
      <div className="activity-info">
        <h3>{activity.title}</h3>
        <p>{activity.description}</p>
        <span>{activity.category}</span>
      </div>

      <div className="activity-actions">
        <button onClick={() => onToggle(activity.id)}>
          {activity.completed ? 'Batalkan' : 'Selesai'}
        </button>

        <button onClick={() => onEdit(activity)}>
          Edit
        </button>

        <button
        onClick={() => {
            const confirmed = window.confirm(
            'Apakah kamu yakin ingin menghapus kegiatan ini?',
            )

            if (confirmed) {
            onDelete(activity.id)
            }
        }}
        >
        Hapus
        </button>
      </div>
    </div>
  )
}

export default ActivityCard
