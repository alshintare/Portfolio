import { useState, useEffect } from 'react'
import { X } from 'lucide-react'

const EMOJIS = { ml: '🤖', web: '🌐', design: '🎨' }

export default function ProjectModal({ mode, project, onSave, onClose }) {
  const isEdit = mode === 'edit'
  const [form, setForm] = useState({
    title: '',
    category: 'ml',
    subcategory: '',
    description: '',
    tech: '',
    emoji: '🤖',
    link: '',
  })

  useEffect(() => {
    if (isEdit && project) {
      setForm({
        ...project,
        tech: Array.isArray(project.tech) ? project.tech.join(', ') : project.tech,
      })
    }
  }, [isEdit, project])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => {
      const updated = { ...prev, [name]: value }
      if (name === 'category') updated.emoji = EMOJIS[value] || '📁'
      return updated
    })
  }

  const handleSubmit = () => {
    if (!form.title.trim() || !form.description.trim()) return
    const techArr = form.tech
      ? form.tech.split(',').map(t => t.trim()).filter(Boolean)
      : []
    onSave({ ...form, tech: techArr })
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? 'Edit Project' : 'Tambah Project Baru'}</h2>
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
        </div>

        <div className="form-group">
          <label className="form-label">Judul Project *</label>
          <input
            className="form-input"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Nama project kamu..."
          />
        </div>

        <div className="form-group">
          <label className="form-label">Kategori *</label>
          <select className="form-select" name="category" value={form.category} onChange={handleChange}>
            <option value="ml">Machine Learning</option>
            <option value="web">Web Development</option>
            <option value="design">UI/UX Design</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Subkategori</label>
          <input
            className="form-input"
            name="subcategory"
            value={form.subcategory}
            onChange={handleChange}
            placeholder="Klasifikasi / Regresi / Landing Page / dll"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Deskripsi *</label>
          <textarea
            className="form-textarea"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Ceritakan tentang project ini..."
          />
        </div>

        <div className="form-group">
          <label className="form-label">Teknologi (pisahkan dengan koma)</label>
          <input
            className="form-input"
            name="tech"
            value={form.tech}
            onChange={handleChange}
            placeholder="Python, TensorFlow, React..."
          />
        </div>

        <div className="form-group">
          <label className="form-label">Link Project (opsional)</label>
          <input
            className="form-input"
            name="link"
            value={form.link}
            onChange={handleChange}
            placeholder="https://github.com/..."
          />
        </div>

        <div className="form-actions">
          <button className="btn-cancel" onClick={onClose}>Batal</button>
          <button className="btn-save" onClick={handleSubmit}>
            {isEdit ? 'Simpan Perubahan' : 'Tambah Project'}
          </button>
        </div>
      </div>
    </div>
  )
}
