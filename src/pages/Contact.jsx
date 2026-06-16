import { useState } from 'react'
import { Mail, Instagram, Github, Linkedin, Send, CheckCircle } from 'lucide-react'

const contactLinks = [
  { icon: <Mail size={18} />, label: 'Email', value: 'alshintareee@email.com', href: 'mailto:alshintareee@email.com' },
  { icon: <Instagram size={18} />, label: 'Instagram', value: '@athnssh_', href: '#' },
  { icon: <Github size={18} />, label: 'GitHub', value: 'https://github.com/alshintare', href: '#' },
  { icon: <Linkedin size={18} />, label: 'LinkedIn', value: 'Alshinta Rezqiyani Hidayat', href: '#' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <main className="page-wrapper">
      <section className="contact-page section" style={{ paddingTop: '7rem' }}>
        <div className="container">
          <span className="section-label">Mari Terhubung</span>
          <h2 className="section-title">Hubungi Aku!</h2>
          <div className="section-divider" />

          <div className="contact-grid">
            <div className="contact-info">
              <h3>Ayo Berkolaborasi!</h3>
              <p>
                Sedang mencari kandidat PKL yang antusias? Atau punya project seru yang butuh sentuhan kreatif? Aku selalu terbuka untuk peluang baru, kolaborasi, atau sekadar ngobrol soal teknologi dan seni.
              </p>

              <div className="contact-links">
                {contactLinks.map(link => (
                  <a key={link.label} href={link.href} className="contact-link-item">
                    <div className="contact-link-icon">
                      {link.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-light)', marginBottom: '0.1rem' }}>{link.label}</div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>{link.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="contact-form">
              <h3>Kirim Pesan</h3>

              {sent ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                  <CheckCircle size={48} color="var(--sage)" style={{ marginBottom: '1rem' }} />
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '0.5rem' }}>Pesan Terkirim!</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--ink-light)' }}>Terima kasih sudah menghubungi aku. Aku akan membalas secepatnya! 🌸</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Nama *</label>
                      <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="Nama kamu" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input className="form-input" name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@domain.com" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subjek</label>
                    <input className="form-input" name="subject" value={form.subject} onChange={handleChange} placeholder="Tentang apa?" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Pesan *</label>
                    <textarea className="form-textarea" name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Halo Alshinta, aku mau..." />
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    <Send size={16} /> Kirim Pesan
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
