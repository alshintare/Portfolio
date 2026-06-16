import { MapPin, BookOpen, Briefcase, Heart } from 'lucide-react'
import fotoAlshinta from '../assets/alshinta.png'

const hobbies = [
  { icon: '🎨', name: 'Menggambar' },
  { icon: '🖌️', name: 'Melukis' },
  { icon: '🎵', name: 'Musik' },
  { icon: '🖥️', name: 'Canva Design' },
  { icon: '🛍️', name: 'Wirausaha' },
  { icon: '📚', name: 'Belajar Tech' },
]

const skills = [
  'Python', 'Machine Learning', 'Scikit-learn',
  'HTML & CSS', 'JavaScript', 'React', 'PHP',
  'Figma', 'Canva', 'UI/UX Design', 'Pandas',
  'Data Visualization', 'Git & GitHub',
]

export default function About() {
  return (
    <main className="page-wrapper">
      <section className="about-page section" style={{ paddingTop: '7rem' }}>
        <div className="container">
          <div className="about-grid">
            <div className="about-left">
              <div className="about-card">

                {/* Foto menggantikan lingkaran ARH */}
                <div style={{
                  width: '140px',
                  height: '140px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  margin: '0 auto 1.2rem',
                  border: '3px solid var(--terracotta)',
                  boxShadow: '0 4px 20px rgba(196, 97, 74, 0.25)',
                }}>
                  <img
                    src={fotoAlshinta}
                    alt="Alshinta Rezqiyani Hidayat"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                    }}
                  />
                </div>

                <h3>Alshinta Rezqiyani Hidayat</h3>
                <p className="subtitle">Siswa RPL & Graphic Designer</p>
                <ul className="about-info-list">
                  <li><MapPin size={14} /> Indonesia</li>
                  <li><BookOpen size={14} /> Rekayasa Perangkat Lunak (RPL)</li>
                  <li><Briefcase size={14} /> Mempersiapkan PKL</li>
                  <li><Heart size={14} /> Seni, Desain & Teknologi</li>
                </ul>
              </div>
            </div>

            <div className="about-right">
              <span className="section-label">About Me!</span>
              <h2 className="section-title">Sisi Seni &amp; Teknologi</h2>
              <div className="section-divider" />

              <p className="bio-text">
                Halo! Aku <strong>Alshinta</strong>, siswa jurusan <strong>Rekayasa Perangkat Lunak atau (RPL)</strong> yang memiliki passion unik di persimpangan antara seni dan teknologi. Bagi aku, keduanya bukan dua hal yang berbeda — coding itu seni, dan desain itu logika.
              </p>

              <p className="bio-text">
                Di luar coding, aku adalah seorang <strong>seniman kecil</strong> yang suka menggambar dan melukis. Aku bahkan punya pengalaman berwirausaha dengan menjual <strong>keychain custom</strong> hasil gambar tanganku sendiri — membuktikan bahwa kreativitas bisa jadi nilai jual nyata!
              </p>

              <p className="bio-text">
                Aku juga hobi mendesain di <strong>Canva</strong> dan selalu berusaha membuat hal-hal yang tidak hanya fungsional, tapi juga indah secara visual. Oh, ini skill rahasia yang baru kutemukan! Ternyata aku juga suka bermain <strong>Drum</strong>. aku suka bermain drum karena bagiku, makin sulit ketukannya makin seru berlatihnya!
              </p>

              <div className="hobbies-grid">
                {hobbies.map(h => (
                  <div key={h.name} className="hobby-card">
                    <div className="hobby-icon">{h.icon}</div>
                    <div className="hobby-name">{h.name}</div>
                  </div>
                ))}
              </div>

              <div className="skills-section">
                <h3>Skills & Tools</h3>
                <div className="skills-grid">
                  {skills.map(s => (
                    <span key={s} className="skill-tag">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}