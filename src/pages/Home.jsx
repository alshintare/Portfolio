import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import fotoAlshinta from '../assets/alshinta.png'

export default function Home() {
  return (
    <main className="page-wrapper">
      <section className="home-page">
        <div className="home-bg-art" />
        <div className="home-bg-dots" />

        <div className="container">
          <div className="home-content">
            <div className="home-text">
              <p className="home-greeting">✨ Hai, aku</p>
              <h1 className="home-name">
                Alshinta<br />
                <em>Rezqiyani</em><br />
                Hidayat
              </h1>
              <p className="home-tagline">Siswa RPL · Kreator · Pemikir Visual</p>

              <div className="home-role-badges">
                <span className="role-badge primary">Machine Learning</span>
                <span className="role-badge secondary">Web Developer</span>
                <span className="role-badge secondary">UI/UX Designer</span>
                <span className="role-badge secondary">Graphic Designer</span>
              </div>

              <p style={{ fontSize: '0.95rem', color: 'var(--ink-light)', maxWidth: '420px', lineHeight: 1.7 }}>
                Siswa RPL yang mencintai dunia seni dan teknologi. Dari menggambar keychain hingga membangun model machine learning — kreativitas adalah nafasku.
              </p>

              <div className="home-cta">
                <Link to="/projects" className="btn-primary">
                  Lihat Projects <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="btn-outline">
                  Hubungi Aku
                </Link>
              </div>
            </div>

            <div className="home-visual">
              <div className="avatar-frame">
                <div className="avatar-bg-shape" />

                <img
                  src={fotoAlshinta}
                  alt="Alshinta Rezqiyani Hidayat"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    borderRadius: '60% 40% 55% 45% / 50% 45% 55% 50%',
                  }}
                />

                <span className="avatar-decor top-left">🎨 menggambar</span>
                <span className="avatar-decor top-right">🎵 musik</span>
                <span className="avatar-decor bottom-right">✏️ melukis</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}