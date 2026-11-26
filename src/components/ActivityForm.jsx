
import { useState, useEffect } from 'react'

function ActivityForm({ onSubmit, editingActivity, onCancel }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Pribadi')
  const [error, setError] = useState('')

  useEffect(() => {
    if (editingActivity) {
      setTitle(editingActivity.title)
      setDescription(editingActivity.description)
      setCategory(editingActivity.category)
    } else {
      setTitle('')
      setDescription('')
      setCategory('Pribadi')
    }
  }, [editingActivity])

  function handleSubmit(event) {
    event.preventDefault()

    if (!title.trim()) {
        setError('Nama kegiatan wajib diisi.')
        return
    }

    setError('')
    onSubmit({ title: title.trim(), description, category })
    setTitle('')
    setDescription('')
    setCategory('Pribadi')
    }

  return (
    <form className="activity-form" onSubmit={handleSubmit}>
        <h2>{editingActivity ? 'Edit Kegiatan' : 'Tambah Kegiatan'}</h2>

        <input
            type="text"
            placeholder="Nama kegiatan"
            value={title}
            onChange={(event) => {
                setTitle(event.target.value)
                if (event.target.value.trim()) setError('')
            }}
        />

        {error && <p className="form-error">{error}</p>}

        <textarea
            placeholder="Deskripsi kegiatan"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
        />

        <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
        >
            <option value="Pribadi">Pribadi</option>
            <option value="Kuliah">Kuliah</option>
            <option value="Pekerjaan">Pekerjaan</option>
            <option value="Lainnya">Lainnya</option>
        </select>

        <div className="form-actions">
            <button type="submit">
            {editingActivity ? 'Simpan Perubahan' : 'Tambah Kegiatan'}
            </button>

            {editingActivity && (
            <button type="button" onClick={onCancel}>
                Batal
            </button>
            )}
        </div>
    </form>
  )
}

export default ActivityForm
