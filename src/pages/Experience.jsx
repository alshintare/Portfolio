import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { useExperiences } from '../context/ExperienceContext'
import ExperienceModal from '../components/ExperienceModal'

const TYPE_CONFIG = {
  organisasi:   { label: 'Organisasi',          color: '#7A9E7E', bg: '#E8EDE0', dot: '#7A9E7E' },
  lomba:        { label: 'Lomba / Kompetisi',   color: '#C9A84C', bg: '#F5F0D8', dot: '#C9A84C' },
  sertifikasi:  { label: 'Kursus / Sertifikasi',color: '#6A9AB0', bg: '#DFF0F8', dot: '#6A9AB0' },
  lainnya:      { label: 'Lainnya',             color: '#C4614A', bg: '#F5E6E0', dot: '#C4614A' },
}

const TYPE_EMOJI = {
  organisasi: '🏛️',
  lomba: '🏆',
  sertifikasi: '📜',
  lainnya: '📌',
}

const FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'organisasi', label: '🏛️ Organisasi' },
  { key: 'lomba', label: '🏆 Lomba' },
  { key: 'sertifikasi', label: '📜 Sertifikasi' },
  { key: 'lainnya', label: '📌 Lainnya' },
]

export default function Experience() {
  const { experiences, addExperience, updateExperience, deleteExperience } = useExperiences()
  const [modal, setModal] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [toast, setToast] = useState(null)
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? experiences : experiences.filter(e => e.type === filter)

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const handleSave = (data) => {
    if (modal.mode === 'add') {
      addExperience(data)
      showToast('✅ Pengalaman berhasil ditambahkan!')
    } else {
      updateExperience(modal.experience.id, data)
      showToast('✏️ Pengalaman berhasil diperbarui!')
    }
    setModal(null)
  }

  const handleDelete = (id) => {
    deleteExperience(id)
    setConfirmDelete(null)
    showToast('🗑️ Pengalaman berhasil dihapus.')
  }

  return (
    <main className="page-wrapper">
      <section className="experience-page section" style={{ paddingTop: '7rem' }}>
        <div className="container">

          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.5rem' }}>
            <div>
              <span className="section-label">Perjalanan</span>
              <h2 className="section-title">Pengalaman</h2>
              <div className="section-divider" />
            </div>
            <button className="btn-add" onClick={() => setModal({ mode: 'add' })}>
              <Plus size={16} /> Tambah Pengalaman
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="filter-tabs" style={{ marginBottom: '2.5rem' }}>
            {FILTERS.map(f => (
              <button
                key={f.key}
                className={`filter-tab ${filter === f.key ? 'active' : ''}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Timeline */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--ink-light)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📂</div>
              <p>Belum ada pengalaman di kategori ini.</p>
              <p style={{ fontSize: '0.85rem', marginTop: '0.4rem', opacity: 0.6 }}>Klik "Tambah Pengalaman" untuk mulai!</p>
            </div>
          ) : (
            <div className="timeline">
              {filtered.map(exp => {
                const cfg = TYPE_CONFIG[exp.type] || TYPE_CONFIG.lainnya
                return (
                  <div key={exp.id} className="timeline-item">
                    {/* Dot warna sesuai jenis */}
                    <div className="timeline-dot" style={{ background: cfg.dot, boxShadow: `0 0 0 2px ${cfg.dot}` }} />

                    <p className="timeline-date">{exp.year}</p>

                    <div className="timeline-card" style={{ borderLeft: `4px solid ${cfg.dot}` }}>
                      {/* Badge jenis */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.5rem' }}>
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
                          padding: '0.2rem 0.7rem', borderRadius: '100px',
                          fontSize: '0.72rem', fontWeight: 600,
                          background: cfg.bg, color: cfg.color,
                        }}>
                          {TYPE_EMOJI[exp.type]} {cfg.label}
                        </span>

                        {/* Tombol Edit & Hapus */}
                        <div style={{ display: 'flex', gap: '0.4rem', flexShrink: 0 }}>
                          <button
                            className="btn-icon btn-edit"
                            onClick={() => setModal({ mode: 'edit', experience: exp })}
                          >
                            <Pencil size={12} /> Edit
                          </button>
                          <button
                            className="btn-icon btn-delete"
                            onClick={() => setConfirmDelete(exp.id)}
                          >
                            <Trash2 size={12} /> Hapus
                          </button>
                        </div>
                      </div>

                      <h4 className="timeline-title">{exp.title}</h4>
                      {exp.org && <p className="timeline-org">{exp.org}</p>}
                      {exp.desc && <p className="timeline-desc">{exp.desc}</p>}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Modal Add/Edit */}
      {modal && (
        <ExperienceModal
          mode={modal.mode}
          experience={modal.experience}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}

      {/* Modal Konfirmasi Hapus */}
      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal-box" style={{ maxWidth: 380 }} onClick={e => e.stopPropagation()}>
            <h3 className="modal-title" style={{ marginBottom: '0.8rem' }}>Hapus Pengalaman?</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-light)', marginBottom: '1.5rem' }}>
              Tindakan ini tidak bisa dibatalkan. Yakin ingin menghapus pengalaman ini?
            </p>
            <div className="form-actions">
              <button className="btn-cancel" onClick={() => setConfirmDelete(null)}>Batal</button>
              <button
                className="btn-save"
                style={{ background: '#CC3333' }}
                onClick={() => handleDelete(confirmDelete)}
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notifikasi */}
      {toast && <div className="toast">{toast}</div>}
    </main>
  )
}