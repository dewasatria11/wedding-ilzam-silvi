# 💍 Wedding Invitation Website - Ilzam & Silviana

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/wedding-ilzam-silvi)

> Undangan Pernikahan Digital dengan Database Real-time menggunakan Supabase

## 🎉 Demo

**Live Website:** [https://wedding-ilzam-silvi.vercel.app](https://wedding-ilzam-silvi.vercel.app)

## ✨ Fitur

- 🎨 **Modern Design** - Responsive & elegant
- ⏰ **Countdown Timer** - Hitung mundur hari H
- 📍 **Google Maps** - Lokasi acara dengan navigasi
- 💌 **RSVP Form** - Ucapan & doa dari tamu
- 💾 **Real-time Database** - Data tersimpan di Supabase
- 🎵 **Background Music** - Auto-play saat buka undangan
- 📸 **Photo Gallery** - Galeri foto pre-wedding
- 🎁 **Wedding Gift** - Info rekening hadiah
- ✨ **Smooth Animations** - AOS (Animate On Scroll)
- 📱 **Fully Responsive** - Mobile, tablet, desktop

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (jQuery)
- **Database:** Supabase (PostgreSQL)
- **Deployment:** Vercel
- **Libraries:**
  - jQuery
  - AOS (Animate On Scroll)
  - Lightbox
  - SweetAlert2
  - Toastr
  - Feather Icons

## 📁 Struktur Project

```
Wedding/
├── index.html              # Main HTML file
├── vercel.json            # Vercel configuration
├── .gitignore            # Git ignore rules
├── README.md             # This file
│
├── css/
│   ├── style.css         # Main stylesheet
│   └── lightbox.css      # Lightbox styles
│
├── js/
│   ├── jquery.js         # jQuery library
│   ├── script.js         # Main scripts
│   ├── strorage.js       # RSVP logic
│   └── supabase-config.js # Supabase credentials
│
├── images/
│   ├── hero/             # Hero images
│   ├── logo.png          # Website logo
│   ├── cewe.jpg          # Bride photo
│   ├── cowo.jpg          # Groom photo
│   └── rsvp.jpg          # RSVP background
│
├── audio/
│   └── rikisong.mp3      # Background music
│
├── assets/
│   ├── sweetalert2/      # Alert library
│   ├── toastr/           # Notification library
│   └── Arctext/          # Curved text effect
│
└── fonts/                # Custom fonts
```

## 🚀 Quick Start

### 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/wedding-ilzam-silvi.git
cd wedding-ilzam-silvi
```

### 2. Setup Supabase

1. Buat akun di [Supabase](https://supabase.com)
2. Buat project baru
3. Buat tabel `rsvp_messages`:

```sql
CREATE TABLE rsvp_messages (
  id BIGSERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  nama TEXT,
  hubungan TEXT,
  pesan TEXT
);
```

4. Enable RLS dan buat policies:

```sql
-- Enable RLS
ALTER TABLE rsvp_messages ENABLE ROW LEVEL SECURITY;

-- Policy untuk INSERT
CREATE POLICY "Enable insert for all users" ON rsvp_messages
  FOR INSERT WITH CHECK (true);

-- Policy untuk SELECT
CREATE POLICY "Enable read for all users" ON rsvp_messages
  FOR SELECT USING (true);
```

5. Copy credentials ke `js/supabase-config.js`:

```javascript
const SUPABASE_URL = "YOUR_SUPABASE_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";
```

### 3. Test Locally

```bash
# Jalankan local server
python3 -m http.server 8000

# Buka browser
open http://localhost:8000
```

### 4. Deploy ke Vercel

```bash
# Install Vercel CLI (optional)
npm i -g vercel

# Deploy
vercel

# Atau deploy via GitHub:
# 1. Push ke GitHub
# 2. Import di vercel.com
# 3. Deploy!
```

## 📝 Kustomisasi

### Mengubah Data Mempelai

Edit di `index.html`:

```html
<!-- Nama mempelai -->
<h1>Ilzam <span>&</span> Silviana</h1>

<!-- Tanggal -->
<a href="">Save The Date | <span>20 . 10 . 2025</span></a>

<!-- Orang tua -->
<span>Bapak Fahmi Ariful Ikhsan dan Ibu Nur Hijriyah</span>
```

### Mengubah Lokasi Maps

1. Buka Google Maps
2. Cari lokasi
3. Klik Share → Embed a map
4. Copy iframe code
5. Ganti di `index.html` section `location-map`

### Mengubah Warna

Edit di `css/style.css`:

```css
:root {
  --dark-100: #3a4f47; /* Warna utama */
  --dark-75: #5d646f; /* Warna sekunder */
  --bg: #f7f7f7; /* Background */
}
```

## 📊 Database Schema

```
rsvp_messages
├── id (BIGSERIAL, PRIMARY KEY)
├── created_at (TIMESTAMPTZ, DEFAULT NOW())
├── nama (TEXT)
├── hubungan (TEXT)
└── pesan (TEXT)
```

## 🔒 Security

- ✅ HTTPS by default (Vercel)
- ✅ Row Level Security (Supabase)
- ✅ Anon key (safe for frontend)
- ✅ No sensitive data exposed

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 📄 License

Free to use for personal wedding invitations.

## 🙏 Credits

- **Design & Development:** Hiwa Production
- **Database:** Supabase
- **Hosting:** Vercel
- **Icons:** Feather Icons
- **Animations:** AOS Library

## 💬 Support

Jika ada pertanyaan atau issue:

1. Baca dokumentasi di folder `/docs`
2. Check existing issues
3. Create new issue dengan detail lengkap

## 🎊 Special Thanks

Untuk Ilzam & Silviana - Semoga lancar dan bahagia selamanya! 💒✨

---

**Made with ❤️ by Hiwa Production**

Copyright © 2022 - 2025
# wedding-ilzam-silvi
# wedding-ilzam-silvi
# wedding-ilzam-silvi
