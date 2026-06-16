import { useState } from 'react'
import { Plus, Pencil, Trash2, ExternalLink } from 'lucide-react'
import { useProjects } from '../context/ProjectContext'
import ProjectModal from '../components/ProjectModal'

const FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'ml', label: 'Machine Learning' },
  { key: 'web', label: 'Web Dev' },
  { key: 'design', label: 'UI/UX Design' },
]

const CATEGORY_LABELS = {
  ml: 'Machine Learning',
  web: 'Web Development',
  design: 'UI/UX Design',
}

export default function Projects() {
  const { projects, addProject, updateProject, deleteProject } = useProjects()
  const [filter, setFilter] = useState('all')
  const [modal, setModal] = useState(null) // null | { mode: 'add' } | { mode: 'edit', project }
  const [toast, setToast] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter)

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const handleSave = (data) => {
    if (modal.mode === 'add') {
      addProject(data)
      showToast('✅ Project berhasil ditambahkan!')
    } else {
      updateProject(modal.project.id, data)
      showToast('✏️ Project berhasil diperbarui!')
    }
    setModal(null)
  }

  const handleDelete = (id) => {
    deleteProject(id)
    setConfirmDelete(null)
    showToast('🗑️ Project berhasil dihapus.')
  }

  return (
    <main className="page-wrapper">
      <section className="projects-page section" style={{ paddingTop: '7rem' }}>
        <div className="container">
          <div className="projects-header">
            <div>
              <span className="section-label">Portfolio</span>
              <h2 className="section-title">Projects</h2>
              <div className="section-divider" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', alignItems: 'flex-end' }}>
              <button className="btn-add" onClick={() => setModal({ mode: 'add' })}>
                <Plus size={16} /> Tambah Project
              </button>
              <div className="filter-tabs">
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
            </div>
          </div>

          <div className="projects-grid">
            {filtered.length === 0 && (
              <div className="no-projects">
                <div className="empty-icon">📂</div>
                <p>Belum ada project di kategori ini.</p>
                <p style={{ fontSize: '0.85rem', marginTop: '0.4rem', opacity: 0.6 }}>Klik "Tambah Project" untuk mulai!</p>
              </div>
            )}

            {filtered.map(project => (
              <div key={project.id} className="project-card">
                <div className={`project-thumbnail ${project.category}`}>
                  <span>{project.emoji || '📁'}</span>
                  <span className={`project-category-badge badge-${project.category}`}>
                    {project.subcategory || CATEGORY_LABELS[project.category]}
                  </span>
                </div>

                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-tech">
                    {(project.tech || []).map(t => (
                      <span key={t} className="tech-chip">{t}</span>
                    ))}
                  </div>
                </div>

                <div className="project-actions">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-icon btn-edit"
                    >
                      <ExternalLink size={13} /> Lihat
                    </a>
                  )}
                  <button
                    className="btn-icon btn-edit"
                    onClick={() => setModal({ mode: 'edit', project })}
                  >
                    <Pencil size={13} /> Edit
                  </button>
                  <button
                    className="btn-icon btn-delete"
                    onClick={() => setConfirmDelete(project.id)}
                  >
                    <Trash2 size={13} /> Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add/Edit Modal */}
      {modal && (
        <ProjectModal
          mode={modal.mode}
          project={modal.project}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}

      {/* Delete Confirm */}
      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal-box" style={{ maxWidth: 380 }} onClick={e => e.stopPropagation()}>
            <h3 className="modal-title" style={{ marginBottom: '0.8rem' }}>Hapus Project?</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-light)', marginBottom: '1.5rem' }}>
              Tindakan ini tidak bisa dibatalkan. Yakin ingin menghapus project ini?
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

      {/* Toast */}
      {toast && (
        <div className="toast">{toast}</div>
      )}
    </main>
  )
}
