import { createContext, useContext, useState } from 'react'

const INITIAL_PROJECTS = [
  {
    id: 1,
    title: 'Klasifikasi Level Coding Siswa',
    category: 'ml',
    subcategory: 'Klasifikasi',
    description: 'Model machine learning menggunakan berbagai algoritma untuk mengklasifikasi level coding siswa. Dataset sekitar 174 dengan akurasi mencapai 90%.',
    tech: ['Python', 'Matplotlib', 'Scikit-learn', 'Pandas'],
    emoji: '💻',
    link: 'https://github.com/alshintare/klasifikasi_level_coding_siswa',
  },
  {
    id: 2,
    title: 'Prediksi Followers Instagram',
    category: 'ml',
    subcategory: 'Regresi',
    description: 'Regresi linear dan random forest untuk memprediksi jumlah followers Instagram berdasarkan fitur following, postingan, dan likes. RMSE final: 0.86%.',
    tech: ['Python', 'Scikit-learn', 'Matplotlib', 'NumPy'],
    emoji: '📩',
    link: 'https://github.com/alshintare/regresi_followers',
  },
  {
    id: 3,
    title: 'Segmentasi Mobil',
    category: 'ml',
    subcategory: 'Clustering',
    description: 'K-Means clustering untuk segmentasi mobil berdasarkan Usia, dan Tahun analysis.',
    tech: ['Python', 'Scikit-learn', 'Seaborn', 'Pandas'],
    emoji: '📊',
    link: 'https://github.com/alshintare/clustering_mobil',
  },
  {
    id: 4,
    title: 'Forecasting Penjualan Kopi Harian',
    category: 'ml',
    subcategory: 'Time Series',
    description: 'Prediksi penjualan menggunakan Prophet untuk meramalkan penjualan kopi harian selama 30 hari ke depan.',
    tech: ['Python', 'TensorFlow', 'Forecast', 'Prophet'],
    emoji: '📈',
    link: 'https://github.com/alshintare/TimeSeries_PenjualanKopiHarian',
  },
  {
    id: 5,
    title: 'Landing Page Toko Bunga',
    category: 'web',
    subcategory: 'Landing Page',
    description: 'Landing page modern untuk toko bunga dengan desain floral yang elegan. Fitur animasi smooth dan responsive design.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    emoji: '🌸',
    link: '',
  },
  {
    id: 6,
    title: 'UI/UX App Pemesanan Pakaian Thrift',
    category: 'design',
    subcategory: 'UI/UX',
    description: 'Desain antarmuka aplikasi pemesanan pakaian thrift dengan user journey yang intuitif. Dibuat di Figma dengan design system yang konsisten.',
    tech: ['Figma', 'Canva', 'Prototyping'],
    emoji: '🧥',
    link: '',
  },
]

const ProjectContext = createContext(null)

export function ProjectProvider({ children }) {
  const [projects, setProjects] = useState(INITIAL_PROJECTS)
  const [nextId, setNextId] = useState(7)

  const addProject = (data) => {
    const newProject = { ...data, id: nextId }
    setProjects(prev => [newProject, ...prev])
    setNextId(prev => prev + 1)
  }

  const updateProject = (id, data) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...data } : p))
  }

  const deleteProject = (id) => {
    setProjects(prev => prev.filter(p => p.id !== id))
  }

  return (
    <ProjectContext.Provider value={{ projects, addProject, updateProject, deleteProject }}>
      {children}
    </ProjectContext.Provider>
  )
}

export function useProjects() {
  return useContext(ProjectContext)
}
