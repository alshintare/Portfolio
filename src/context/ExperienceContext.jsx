import { createContext, useContext, useState } from 'react'

const INITIAL_EXPERIENCES = [
  {
    id: 1,
    type: 'lainnya',
    year: '2025 – Sekarang',
    title: 'Wirausaha Keychain Custom',
    org: 'Usaha Mandiri',
    desc: 'Membuat dan menjual keychain custom berbasis gambar tangan sendiri. Mengelola pesanan, desain, produksi, hingga pengiriman.',
  },
  {
    id: 2,
    type: 'lainnya',
    year: '2024 – Sekarang',
    title: 'Siswa Aktif Jurusan RPL',
    org: 'SMK Rekayasa Perangkat Lunak',
    desc: 'Belajar pengembangan perangkat lunak, pemrograman web, basis data, dan proyek tim.',
  },
  {
    id: 3,
    type: 'lainnya',
    year: '2025 – Sekarang',
    title: 'Proyek Machine Learning',
    org: 'Tugas Akhir & Mandiri',
    desc: 'Mengembangkan beberapa proyek ML mencakup klasifikasi, regresi, clustering, dan time series forecasting.',
  },
  {
    id: 4,
    type: 'lainnya',
    year: '2024',
    title: 'Desain UI/UX & Web',
    org: 'Proyek Sekolah & Pribadi',
    desc: 'Merancang antarmuka aplikasi menggunakan Figma dan Canva. Membangun landing page dan komponen web.',
  },
]

const ExperienceContext = createContext(null)

export function ExperienceProvider({ children }) {
  const [experiences, setExperiences] = useState(INITIAL_EXPERIENCES)
  const [nextId, setNextId] = useState(5)

  const addExperience = (data) => {
    setExperiences(prev => [{ ...data, id: nextId }, ...prev])
    setNextId(prev => prev + 1)
  }

  const updateExperience = (id, data) => {
    setExperiences(prev => prev.map(e => e.id === id ? { ...e, ...data } : e))
  }

  const deleteExperience = (id) => {
    setExperiences(prev => prev.filter(e => e.id !== id))
  }

  return (
    <ExperienceContext.Provider value={{ experiences, addExperience, updateExperience, deleteExperience }}>
      {children}
    </ExperienceContext.Provider>
  )
}

export function useExperiences() {
  return useContext(ExperienceContext)
}