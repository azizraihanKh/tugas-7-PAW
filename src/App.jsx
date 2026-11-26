import { useState, useRef, useEffect } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Header from './components/Header'
import SummaryCard from './components/SummaryCard'
import ActivityCard from './components/ActivityCard'
import ActivityForm from './components/ActivityForm'
import ActivityFilter from './components/ActivityFilter'

function App() {
  const [activities, setActivities] = useState([
    {
      id: 1,
      title: 'Mengerjakan tugas PAW',
      description: 'Menyelesaikan tugas React dan Vite.',
      category: 'Kuliah',
      completed: false,
    },
    {
      id: 2,
      title: 'Membaca buku',
      description: 'Membaca buku selama 30 menit.',
      category: 'Pribadi',
      completed: true,
    },
    {
      id: 3,
      title: 'Belajar JavaScript',
      description: 'Mempelajari konsep dasar JavaScript.',
      category: 'Kuliah',
      completed: false,
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('Semua')
  const [editingActivity, setEditingActivity] = useState(null)

  const editFormRef = useRef(null)
  
  useEffect(() => {
    if (editingActivity && editFormRef.current) {
      editFormRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }
  }, [editingActivity])

  // Menambahkan atau mengedit kegiatan
  function handleFormSubmit(activityData) {
    if (editingActivity) {
      setActivities((prev) =>
        prev.map((activity) =>
          activity.id === editingActivity.id
            ? { ...activity, ...activityData }
            : activity
        )
      )

      setEditingActivity(null)
    } else {
      const newActivity = {
        id: Date.now(),
        ...activityData,
        completed: false,
      }

      setActivities((prev) => [newActivity, ...prev])
    }

    setShowForm(false)
  }

  // Mengubah status kegiatan
  function handleToggle(id) {
    setActivities((prev) =>
      prev.map((activity) =>
        activity.id === id
          ? { ...activity, completed: !activity.completed }
          : activity
      )
    )
  }

  // Menghapus kegiatan
  function handleDelete(id) {
    setActivities((prev) =>
      prev.filter((activity) => activity.id !== id)
    )

    if (editingActivity?.id === id) {
      setEditingActivity(null)
    }
  }

  // Memilih kegiatan untuk diedit
  function handleEdit(activity) {
    setEditingActivity(activity)
    setShowForm(true)
  }

  // Membatalkan proses edit
  function handleCancelEdit() {
    setEditingActivity(null)
    setShowForm(false)
  }

  // Menghitung ringkasan kegiatan
  const totalActivities = activities.length
  const completedActivities = activities.filter(
    (activity) => activity.completed
  ).length
  const pendingActivities = totalActivities - completedActivities

  // Menerapkan pencarian dan filter
  const filteredActivities = activities.filter((activity) => {
    const keyword = search.toLowerCase()

    const matchesSearch =
      activity.title.toLowerCase().includes(keyword) ||
      activity.description.toLowerCase().includes(keyword) ||
      activity.category.toLowerCase().includes(keyword)

    const matchesFilter =
      filter === 'Semua' ||
      (filter === 'Selesai' && activity.completed) ||
      (filter === 'Belum Selesai' && !activity.completed)

    return matchesSearch && matchesFilter
  })

  return (
    <>
      <Navbar />

      <main className="container">
        <Header />

        <section className="summary-section">
          <h2>Ringkasan Kegiatan</h2>

          <div className="summary-grid">
            <SummaryCard
              title="Total Kegiatan"
              count={totalActivities}
              description="Semua kegiatan"
            />

            <SummaryCard
              title="Belum Selesai"
              count={pendingActivities}
              description="Kegiatan yang perlu dilakukan"
            />

            <SummaryCard
              title="Selesai"
              count={completedActivities}
              description="Kegiatan yang telah diselesaikan"
            />
          </div>
        </section>

        
        <section className="activity-section" id="kegiatan">
          <div className="section-heading">
            <div>
              <h2>Daftar Kegiatan</h2>
              <p>Atur dan pantau kegiatan harianmu.</p>
            </div>

            <button
              className="add-activity-button"
              onClick={() => {
                if (showForm) {
                  handleCancelEdit()
                } else {
                  setEditingActivity(null)
                  setShowForm(true)
                }
              }}
            >
              {showForm ? 'Tutup Form' : '+ Tambah Kegiatan'}
            </button>
          </div>

          {showForm && !editingActivity && (
            <ActivityForm
              onSubmit={handleFormSubmit}
              editingActivity={null}
              onCancel={handleCancelEdit}
            />
          )}

          <ActivityFilter
            search={search}
            onSearchChange={setSearch}
            filter={filter}
            onFilterChange={setFilter}
          />

          <div className="activity-list">
            {filteredActivities.length > 0 ? (
              filteredActivities.map((activity) => (
                <div className="activity-item" key={activity.id}>
                  <ActivityCard
                    activity={activity}
                    onToggle={handleToggle}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />

                  {editingActivity?.id === activity.id && (
                    <div ref={editFormRef}>
                      <ActivityForm
                        onSubmit={handleFormSubmit}
                        editingActivity={editingActivity}
                        onCancel={handleCancelEdit}
                      />
                    </div>
                  )}
                </div>
              ))

            ) : (
              <div className="empty-state">
                <h3>Tidak ada kegiatan ditemukan</h3>
                <p>Coba gunakan kata kunci atau filter yang berbeda.</p>
              </div>
            )}
          </div>
        </section>

        <section className="profile-section" id="tentang">
          <h2>Tentang Pengembang</h2>
          <p>Nama: Raihan Khoirul Aziz</p>
          <p>NIM: 1247050006</p>
          <p>Program Studi: Teknik Informatika</p>
        </section>
      </main>

      <footer className="footer">
        <p>DailyFlow &copy; 2026. Dibuat untuk Tugas 7 PAW.</p>
      </footer>
    </>
  )
}

export default App
