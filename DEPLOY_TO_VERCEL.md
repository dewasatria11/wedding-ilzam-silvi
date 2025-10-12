# 🚀 Panduan Deploy Website Wedding ke Vercel

## 📋 Prerequisites (Yang Harus Disiapkan)

### ✅ Checklist Sebelum Deploy:

- [x] Website sudah berjalan dengan baik di local
- [x] Database Supabase sudah setup (tabel, RLS, policies)
- [x] Supabase credentials sudah di `js/supabase-config.js`
- [ ] Akun GitHub (gratis)
- [ ] Akun Vercel (gratis)

---

## 🎯 Langkah 1: Persiapan File & Folder

### 1.1 Struktur Folder Harus Benar

Pastikan struktur folder Anda seperti ini:

```
Wedding/
├── index.html          ✅ File utama
├── css/
│   ├── style.css
│   └── lightbox.css
├── js/
│   ├── jquery.js
│   ├── script.js
│   ├── strorage.js
│   └── supabase-config.js  ✅ Penting!
├── images/
│   ├── hero/
│   ├── logo.png
│   ├── cewe.jpg
│   ├── cowo.jpg
│   └── rsvp.jpg
├── audio/
│   └── rikisong.mp3
├── assets/
│   ├── sweetalert2/
│   ├── toastr/
│   └── Arctext/
└── fonts/
```

### 1.2 Buat File `.gitignore`

Untuk melindungi file yang tidak perlu di-upload:

```gitignore
# macOS
.DS_Store
.AppleDouble
.LSOverride

# Windows
Thumbs.db
ehthumbs.db
Desktop.ini

# Editor
.vscode/
.idea/
*.swp
*.swo

# Logs
*.log

# Environment variables (optional)
.env
.env.local

# Node modules (jika ada)
node_modules/
```

**Cara membuat:**

1. Buka terminal di folder project
2. Ketik: `touch .gitignore`
3. Copy isi di atas ke file `.gitignore`

### 1.3 Buat File `vercel.json` (Opsional, untuk konfigurasi)

```json
{
  "version": 2,
  "name": "wedding-ilzam-silvi",
  "builds": [
    {
      "src": "index.html",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/$1"
    }
  ]
}
```

**Cara membuat:**

1. Buat file baru: `vercel.json` di root folder
2. Copy JSON di atas
3. Save

---

## 🐙 Langkah 2: Upload ke GitHub

### 2.1 Buat Akun GitHub (Jika Belum Punya)

1. Kunjungi: https://github.com
2. Klik **"Sign up"**
3. Isi form (username, email, password)
4. Verify email Anda
5. Login

### 2.2 Install Git di Komputer (Jika Belum Ada)

**Cek apakah sudah ada Git:**

```bash
git --version
```

**Jika belum ada, install:**

- **macOS**: Buka Terminal, ketik `git --version` (akan auto install)
- **Windows**: Download dari https://git-scm.com/download/win
- **Linux**: `sudo apt-get install git`

### 2.3 Buat Repository Baru di GitHub

1. **Login ke GitHub**
2. **Klik tombol "+"** di pojok kanan atas → **"New repository"**
3. **Isi form:**
   - Repository name: `wedding-ilzam-silvi` (atau nama lain)
   - Description: `Wedding Invitation Website - Ilzam & Silviana`
   - **Public** atau **Private** (pilih Public agar gratis)
   - ❌ **JANGAN centang** "Add a README file"
   - ❌ **JANGAN pilih** .gitignore template
   - ❌ **JANGAN pilih** license
4. **Klik "Create repository"**

### 2.4 Upload Project ke GitHub

**Buka Terminal** di folder project Wedding Anda:

```bash
# 1. Pindah ke folder project
cd "/Users/dewasatriaaa/Downloads/KULIAH/PROJECT CODE/Wedding"

# 2. Inisialisasi Git
git init

# 3. Tambahkan semua file
git add .

# 4. Commit pertama
git commit -m "Initial commit - Wedding website"

# 5. Hubungkan ke GitHub repository (GANTI dengan URL repo Anda!)
git remote add origin https://github.com/USERNAME/wedding-ilzam-silvi.git

# 6. Push ke GitHub
git branch -M main
git push -u origin main
```

**PENTING:** Ganti `USERNAME` dengan username GitHub Anda!

Contoh:

```bash
git remote add origin https://github.com/dewasatriaaa/wedding-ilzam-silvi.git
```

### 2.5 Verifikasi Upload Berhasil

1. Buka GitHub repository Anda di browser
2. Refresh halaman
3. Anda harus melihat semua file sudah ter-upload ✅

---

## 🌐 Langkah 3: Deploy ke Vercel

### 3.1 Buat Akun Vercel

1. **Kunjungi:** https://vercel.com
2. **Klik "Sign Up"**
3. **Pilih "Continue with GitHub"** (paling mudah)
4. **Authorize Vercel** untuk akses GitHub Anda
5. **Login berhasil!** ✅

### 3.2 Import Project dari GitHub

1. **Di Dashboard Vercel**, klik **"Add New..." → "Project"**
2. **Pilih "Import Git Repository"**
3. **Cari repository** `wedding-ilzam-silvi` di list
4. **Klik "Import"**

### 3.3 Configure Project

**Di halaman Configure Project:**

```
Project Name: wedding-ilzam-silvi
Framework Preset: Other (atau pilih "Static Site")
Root Directory: ./  (biarkan default)
Build Command: (kosongkan - tidak perlu)
Output Directory: (kosongkan - tidak perlu)
Install Command: (kosongkan - tidak perlu)
```

### 3.4 Environment Variables (PENTING!)

**Jika ingin lebih aman**, pindahkan Supabase credentials ke environment variables:

1. **Scroll ke bawah** ke bagian **"Environment Variables"**
2. **Tambahkan 2 variable:**

   ```
   Name: SUPABASE_URL
   Value: https://ozjswibkllchkfunalla.supabase.co

   Name: SUPABASE_ANON_KEY
   Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im96anN3aWJrbGxjaGtmdW5hbGxhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAyNTM4NjgsImV4cCI6MjA3NTgyOTg2OH0.D1GEyPPehGCtV3TmK_ulF1AkiYXA2PzfHcvIhwoFTVs
   ```

**CATATAN:** Untuk static site seperti ini, env variables tidak wajib karena anon key memang untuk public. Tapi jika ingin lebih rapi, bisa gunakan cara ini (perlu edit `supabase-config.js`).

### 3.5 Deploy!

1. **Klik tombol "Deploy"** 🚀
2. **Tunggu proses build** (biasanya 30-60 detik)
3. **Selesai!** Anda akan melihat confetti 🎉

---

## 🎊 Langkah 4: Website Sudah Live!

### 4.1 Akses Website Anda

Vercel akan memberikan URL seperti:

```
https://wedding-ilzam-silvi.vercel.app
```

Atau dengan random ID:

```
https://wedding-ilzam-silvi-xxxx.vercel.app
```

**Klik link tersebut** untuk melihat website Anda yang sudah live! 🎉

### 4.2 Test Semua Fitur

**Checklist Testing:**

- [ ] Website terbuka dengan baik
- [ ] Foto/gambar semua tampil
- [ ] Countdown berjalan
- [ ] Google Maps tampil
- [ ] Form RSVP bisa diisi
- [ ] Pesan tersimpan ke Supabase
- [ ] Pesan muncul di website
- [ ] Tombol "Buka di Google Maps" berfungsi
- [ ] Audio berjalan
- [ ] Animasi AOS berjalan smooth

### 4.3 Verifikasi Data di Supabase

1. Isi form RSVP di website Vercel
2. Buka Supabase Dashboard
3. Table Editor → `rsvp_messages`
4. Data harus muncul! ✅

---

## 🌟 Langkah 5: Custom Domain (Opsional)

### 5.1 Menggunakan Domain Gratis Vercel

Default domain sudah cukup:

```
wedding-ilzam-silvi.vercel.app
```

### 5.2 Menggunakan Domain Sendiri (Berbayar)

**Jika punya domain sendiri** (contoh: `ilzamsilvi.com`):

1. **Di Vercel Dashboard** → Project Settings
2. **Pilih tab "Domains"**
3. **Klik "Add"**
4. **Masukkan domain** Anda
5. **Ikuti instruksi** untuk setting DNS
6. **Tunggu propagasi** (15 menit - 24 jam)

**Domain provider populer:**

- Niagahoster (Indonesia)
- Dewaweb (Indonesia)
- Namecheap (Internasional)
- GoDaddy (Internasional)

---

## 🔄 Langkah 6: Update Website (Jika Ada Perubahan)

### Cara Update Website yang Sudah Live:

**Setiap kali ada perubahan**, jalankan di terminal:

```bash
# 1. Pindah ke folder project
cd "/Users/dewasatriaaa/Downloads/KULIAH/PROJECT CODE/Wedding"

# 2. Tambahkan file yang berubah
git add .

# 3. Commit dengan pesan
git commit -m "Update: deskripsi perubahan"

# 4. Push ke GitHub
git push

# 5. Vercel akan AUTO-DEPLOY! (tunggu 30-60 detik)
```

**Vercel akan otomatis detect perubahan** dan re-deploy website Anda! 🚀

---

## 📊 Monitoring & Analytics

### Dashboard Vercel

**Informasi yang bisa Anda lihat:**

- 📈 Jumlah visitor
- 🌍 Lokasi visitor (negara)
- ⚡ Performance metrics
- 🐛 Error logs (jika ada)
- 📦 Build history

**Cara akses:**

1. Login ke Vercel
2. Pilih project Anda
3. Tab **"Analytics"** untuk melihat statistik

---

## 🔒 Keamanan & Best Practices

### ✅ Yang Sudah Aman:

- Menggunakan HTTPS otomatis dari Vercel ✅
- Supabase RLS melindungi database ✅
- Anon key aman untuk public website ✅

### ⚠️ Tips Keamanan:

1. **Jangan commit file sensitive** (password, private keys)
2. **Gunakan .gitignore** untuk exclude file tidak perlu
3. **Monitor Supabase dashboard** untuk activity mencurigakan
4. **Backup data** Supabase secara berkala (export CSV)

---

## 🎯 Troubleshooting

### 1. Build Failed di Vercel

**Penyebab:**

- File tidak lengkap
- Path tidak benar

**Solusi:**

- Cek Build Logs di Vercel
- Pastikan semua file ter-commit ke GitHub
- Cek struktur folder

### 2. Website Blank/White Screen

**Penyebab:**

- Path file salah (case-sensitive!)
- File tidak ter-upload

**Solusi:**

- Buka DevTools (F12) → Console
- Lihat error apa yang muncul
- Perbaiki path file

### 3. RSVP Tidak Berfungsi

**Penyebab:**

- Supabase credentials salah
- RLS policies belum benar
- CORS issue

**Solusi:**

- Cek `supabase-config.js` → credentials benar?
- Cek Supabase policies → anon role ada?
- Cek Console browser untuk error

### 4. Gambar Tidak Muncul

**Penyebab:**

- Path case-sensitive (hero1.jpg ≠ Hero1.jpg)
- File tidak ter-commit

**Solusi:**

- Rename file dengan lowercase semua
- Commit ulang ke GitHub

### 5. Domain Not Working

**Penyebab:**

- DNS belum propagate
- Setting DNS salah

**Solusi:**

- Tunggu 24 jam untuk propagasi
- Cek setting DNS di domain provider
- Gunakan tool: https://dnschecker.org

---

## 📱 Share ke Tamu Undangan

### Cara Share URL:

**1. WhatsApp:**

```
Assalamualaikum Wr. Wb.

Dengan memohon rahmat dan ridho Allah SWT,
kami mengundang Bapak/Ibu/Saudara/i untuk
menghadiri acara pernikahan kami:

Ilzam & Silviana

📅 Selasa, 20 Oktober 2025
🕐 Pukul 08.00 WIB (Akad) | 11.00 WIB (Resepsi)
📍 Di Kediaman Mempelai Wanita

Buka undangan digital:
👉 https://wedding-ilzam-silvi.vercel.app

Atas kehadiran dan doa restunya, kami ucapkan
terima kasih.

Wassalamualaikum Wr. Wb.
```

**2. Buat QR Code:**

- Kunjungi: https://qr-code-generator.com
- Paste URL website
- Download QR code
- Print di kartu undangan fisik

**3. Link Shortener (Optional):**

- https://bit.ly → buat short link
- Contoh: `bit.ly/ilzam-silvi`

---

## 💰 Biaya

### Gratis Selamanya! 🎉

- ✅ **Vercel**: 100GB bandwidth/bulan (gratis)
- ✅ **Supabase**: 500MB database + 1GB file storage (gratis)
- ✅ **GitHub**: Repository public (gratis)

**Total biaya: Rp 0,-** 💯

**Upgrade (opsional):**

- Domain custom: ~Rp 150.000/tahun
- Vercel Pro: $20/bulan (jika perlu unlimited bandwidth)
- Supabase Pro: $25/bulan (jika perlu database > 500MB)

---

## 🎓 Resources & Tutorial Video

### Documentation:

- Vercel Docs: https://vercel.com/docs
- Supabase Docs: https://supabase.com/docs
- Git Tutorial: https://git-scm.com/book/id/v2

### Tutorial Video:

- Deploy to Vercel: YouTube → search "deploy static site to vercel"
- Git basics: YouTube → search "git github tutorial indonesia"

---

## ✨ Next Steps (Opsional)

### Fitur Tambahan yang Bisa Ditambahkan:

1. **Google Analytics** - Track visitor
2. **WhatsApp Button** - Quick chat dengan mempelai
3. **Live Streaming** - Embed YouTube live
4. **Guest Book** - Tamu tanda tangan digital
5. **Photo Booth** - Upload foto tamu
6. **Countdown Live** - Update real-time di semua device
7. **Music Player Control** - Play/pause button
8. **Multiple Language** - ID & EN

---

## 🎉 Selamat!

Website wedding Anda sudah **LIVE di internet**! 🌐

**Share link ke tamu undangan dan terima ucapan & doa dari mereka!** 💐

---

## 📞 Support

Jika ada masalah:

1. Cek dokumentasi ini dulu
2. Cek DevTools Console (F12)
3. Cek Vercel Build Logs
4. Google error messagenya

**Good luck dan semoga lancar pernikahannya! 💒✨**

---

_Dokumentasi dibuat dengan ❤️ untuk Ilzam & Silviana_
