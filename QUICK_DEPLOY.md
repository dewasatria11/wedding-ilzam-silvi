# 🚀 Quick Deploy Guide - Vercel + Supabase

## ⚡ Deploy dalam 10 Menit!

### 1️⃣ Persiapan (2 menit)

```bash
# Buat file .gitignore
touch .gitignore

# Isi .gitignore dengan:
.DS_Store
.vscode/
*.log
```

---

### 2️⃣ Upload ke GitHub (3 menit)

```bash
# Di terminal, jalankan satu per satu:
cd "/Users/dewasatriaaa/Downloads/KULIAH/PROJECT CODE/Wedding"

git init
git add .
git commit -m "Initial commit"

# Buat repo baru di GitHub, lalu:
git remote add origin https://github.com/USERNAME/wedding-ilzam-silvi.git
git branch -M main
git push -u origin main
```

**GANTI `USERNAME` dengan username GitHub Anda!**

---

### 3️⃣ Deploy ke Vercel (5 menit)

1. Buka https://vercel.com
2. Login dengan GitHub
3. Klik **"New Project"**
4. Import repository `wedding-ilzam-silvi`
5. Klik **"Deploy"** (biarkan setting default)
6. Tunggu 30-60 detik
7. **SELESAI!** 🎉

**URL Website:** `https://wedding-ilzam-silvi.vercel.app`

---

### 4️⃣ Test Website

✅ Buka URL → Website tampil
✅ Isi form RSVP → Data masuk ke Supabase
✅ Share URL ke tamu undangan!

---

## 🔄 Update Website

Setiap kali ada perubahan:

```bash
git add .
git commit -m "Update website"
git push
```

**Vercel auto-deploy dalam 30 detik!** ⚡

---

## 📋 Checklist

- [ ] Website sudah berjalan di local
- [ ] Supabase sudah setup (tabel + RLS)
- [ ] Punya akun GitHub
- [ ] Punya akun Vercel
- [ ] Code sudah di-push ke GitHub
- [ ] Deploy berhasil di Vercel
- [ ] Test form RSVP berfungsi
- [ ] Share URL ke tamu

---

## 🆘 Troubleshooting Cepat

| Masalah          | Solusi                             |
| ---------------- | ---------------------------------- |
| Build failed     | Cek Build Logs di Vercel           |
| Website blank    | Buka F12 Console, lihat error      |
| RSVP tidak jalan | Cek Supabase credentials           |
| Gambar hilang    | Path case-sensitive, cek nama file |

---

## 💰 Biaya: **GRATIS!** 🎉

- Vercel: Gratis untuk static site
- Supabase: Gratis tier 500MB
- GitHub: Gratis untuk public repo

---

## 📱 Share ke Tamu

WhatsApp message template:

```
Undangan Pernikahan Digital

Ilzam & Silviana
20 Oktober 2025

Buka undangan:
https://wedding-ilzam-silvi.vercel.app

Terima kasih 🙏
```

---

**🎊 Selamat! Website wedding sudah LIVE!**

_Untuk panduan lengkap, baca: DEPLOY_TO_VERCEL.md_
