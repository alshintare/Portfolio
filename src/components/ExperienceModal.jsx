import { useState, useEffect } from 'react'
import { X } from 'lucide-react'

const TYPE_OPTIONS = [
  { value: 'organisasi', label: '🏛️ Organisasi' },
  { value: 'lomba', label: '🏆 Lomba / Kompetisi' },
  { value: 'sertifikasi', label: '📜 Kursus / Sertifikasi' },
  { value: 'lainnya', label: '📌 Lainnya' },
]

export default function ExperienceModal({ mode, experience, onSave, onClose }) {
  const isEdit = mode === 'edit'
  const [form, setForm] = useState({
    type: 'organisasi',
    year: '',
    title: '',
    org: '',
    desc: '',
  })

  useEffect(() => {
    if (isEdit && experience) {
      setForm({
        type: experience.type || 'lainnya',
        year: experience.year || '',
        title: experience.title || '',
        org: experience.org || '',
        desc: experience.desc || '',
      })
    }
  }, [isEdit, experience])

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = () => {
    if (!form.title.trim() || !form.year.trim()) return
    onSave(form)
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? 'Edit Pengalaman' : 'Tambah Pengalaman'}</h2>
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
        </div>

        <div className="form-group">
          <label className="form-label">Jenis Pengalaman *</label>
          <select className="form-select" name="type" value={form.type} onChange={handleChange}>
            {TYPE_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Tahun *</label>
          <input
            className="form-input"
            name="year"
            value={form.year}
            onChange={handleChange}
            placeholder="contoh: 2024 atau 2023 – 2024"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Nama Kegiatan *</label>
          <input
            className="form-input"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Nama lomba, organisasi, atau kursus..."
          />
        </div>

        <div className="form-group">
          <label className="form-label">Institusi / Penyelenggara</label>
          <input
            className="form-input"
            name="org"
            value={form.org}
            onChange={handleChange}
            placeholder="Nama sekolah, lembaga, atau platform..."
          />
        </div>

        <div className="form-group">
          <label className="form-label">Deskripsi</label>
          <textarea
            className="form-textarea"
            name="desc"
            value={form.desc}
            onChange={handleChange}
            placeholder="Ceritakan pengalaman ini..."
            rows={4}
          />
        </div>

        <div className="form-actions">
          <button className="btn-cancel" onClick={onClose}>Batal</button>
          <button className="btn-save" onClick={handleSubmit}>
            {isEdit ? 'Simpan Perubahan' : 'Tambah'}
          </button>
        </div>
      </div>
    </div>
  )
}