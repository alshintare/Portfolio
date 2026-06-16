# 🎨 Portfolio Alshinta Rezqiyani Hidayat

Website portofolio personal dengan React Vite, CRUD project, dan desain bertema seni.

## 🚀 Cara Menjalankan

### 1. Buka folder di VS Code
```bash
cd portfolio-alshinta
code .
```

### 2. Install dependencies
```bash
npm install
```

### 3. Jalankan development server
```bash
npm run dev
```

### 4. Buka di browser
```
http://localhost:5173
```

---

## 📁 Struktur Project

```
portfolio-alshinta/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          ← Navigasi responsif
│   │   ├── Footer.jsx          ← Footer
│   │   └── ProjectModal.jsx    ← Modal Add/Edit project
│   ├── context/
│   │   └── ProjectContext.jsx  ← State management CRUD
│   ├── pages/
│   │   ├── Home.jsx            ← Halaman beranda
│   │   ├── About.jsx           ← Tentang aku
│   │   ├── Projects.jsx        ← Portfolio + CRUD
│   │   ├── Experience.jsx      ← Timeline pengalaman
│   │   └── Contact.jsx         ← Form kontak
│   ├── App.jsx                 ← Router utama
│   ├── main.jsx                ← Entry point
│   └── index.css               ← Global styles
├── index.html
├── vite.config.js
└── package.json
```

---

## ✨ Fitur

- **5 Halaman**: Home, About, Projects, Experience, Contact
- **CRUD Projects**: Tambah, Edit, Hapus, Filter project
- **Responsive**: Mobile-friendly
- **Animasi**: Transisi halus di semua komponen
- **Filter**: Saring project berdasarkan kategori

## 🎨 Kustomisasi

### Ubah info pribadi:
- **Nama/bio**: `src/pages/About.jsx`
- **Kontak**: `src/pages/Contact.jsx` (ubah email, social media)
- **Pengalaman**: `src/pages/Experience.jsx`

### Ubah warna tema:
Edit CSS variables di `src/index.css`:
```css
:root {
  --terracotta: #C4614A;  /* Warna aksen utama */
  --cream: #F5F0E8;        /* Background */
  --ink: #1C1A17;          /* Teks */
}
```

### Build untuk production:
```bash
npm run build
```

---

Dibuat dengan ❤️ untuk persiapan PKL dan karir.
