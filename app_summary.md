# Ringkasan Eksekutif: Aplikasi Full‑Stack ChatBot AI "Nexus - By Rafly"

## 1. Pendahuluan
**Nexus** adalah aplikasi chatbot AI modern dengan antarmuka pengguna yang super bersih, responsif, dan kaya animasi. Menggunakan model AI dari NVIDIA (Qwen3.5‑122B) melalui API, Nexus mampu memberikan pengalaman percakapan yang alami dan cepat. Aplikasi dibangun di atas **Next.js 16.1.6** dengan App Router, memanfaatkan **Tailwind CSS** dan komponen **shadcn/ui** untuk desain yang konsisten, serta **MongoDB** untuk menyimpan riwayat chat pengguna (opsional). Seluruh alur dirancang agar terasa modern, profesional, dan scalable.

---

## 2. Dependencies & Teknologi yang Digunakan
Berikut adalah daftar lengkap dependensi yang diperlukan (wajib diinstal) beserta perannya dalam aplikasi:

| Dependensi                         | Versi      | Kegunaan                                                                         |
|------------------------------------|------------|----------------------------------------------------------------------------------|
| `next@16.1.6`                      | 16.1.6     | Framework React dengan App Router, server‑side rendering, API routes.            |
| `react@19` & `react-dom@19`        | 19         | Pustaka utama untuk membangun antarmuka.                                         |
| `typescript`                       | 5.x        | Type safety untuk kode yang lebih terstruktur.                                   |
| `tailwindcss`                      | 3.x        | Utility‑first CSS framework untuk styling cepat.                                 |
| `@tailwindcss/postcss`             | –          | Plugin Tailwind untuk PostCSS.                                                   |
| `postcss`                          | 8.x        | Alat transformasi CSS.                                                           |
| `shadcn-ui`                        | 2.x        | Koleksi komponen React yang dapat disesuaikan (via `npx shadcn-ui@latest init`). |
| `lucide-react`                     | 0.46       | Ikon modern dan ringan.                                                          |
| `framer-motion`                    | 11.x       | Animasi React yang powerful.                                                     |
| `motion`                           | 11.x       | (Sering alias framer‑motion)                                                     |
| `lenis`                            | 1.x        | Smooth scrolling dengan efek physics.                                            |
| `gsap`                             | 3.x        | Animasi tingkat lanjut (opsional untuk efek tambahan).                           |
| `clsx` & `tailwind-merge`          | –          | Menggabungkan kelas Tailwind secara kondisional.                                 |
| `@tanstack/react-query`            | 5.x        | Manajemen data fetching, caching, dan state server.                              |
| `zustand`                          | 5.x        | State management yang ringan dan cepat.                                          |
| `react-hook-form`                  | 7.x        | Form handling yang performan.                                                    |
| `zod` & `@hookform/resolvers`      | 3.x        | Validasi schema untuk form.                                                      |
| `axios`                            | 1.x        | HTTP client untuk memanggil API eksternal (NVIDIA).                              |
| `mongodb` & `mongoose`             | 6.x / 8.x  | Driver dan ODM untuk MongoDB.                                                    |
| `@vercel/analytics`                | –          | (Opsional) Analytics untuk Vercel.                                               |
| `sharp`                            | 0.x        | Optimasi gambar (untuk thumbnail).                                               |

**Catatan:** Semua dependensi di atas harus diinstal dengan perintah `npm install <nama-paket>`. Pastikan juga untuk mengkonfigurasi Tailwind, shadcn/ui, dan MongoDB connection string di file `.env.local`.

---

## 3. Fitur‑Fitur Utama

### 3.1 Desain & Antarmuka
- **Tema gelap default** dengan latar gradien (hijau/biru) dan efek *glassmorphism* (background blur, transparansi).
- **Layout responsif** untuk mobile, tablet, dan desktop — container chat terpusat, lebar menyesuaikan.
- **Gelembung pesan** dengan sudut membulat, bayangan lembut:
  - Pesan pengguna di kanan (warna aksen).
  - Pesan bot di kiri (warna abu‑abu gelap).
  - Animasi muncul (scale/fade) menggunakan Framer Motion.
- **Scroll area** khusus untuk pesan, dengan tombol “Scroll to bottom” yang muncul ketika pengguna tidak berada di paling bawah.
- **Input field** dengan efek fokus, ditemani tombol kirim berbentuk ikon (Lucide).
- **Typing indicator** animasi tiga titik saat bot sedang memproses jawaban.
- **Smooth scrolling** menggunakan Lenis, didukung GSAP untuk transisi halus.

### 3.2 Fungsionalitas Chat
- **Integrasi NVIDIA API** (model `qwen/qwen3.5-122b-a10b`) dengan dukungan *streaming* — respons diterima secara real‑time dan ditampilkan token per token.
- **Parameter model** dapat diatur (max_tokens, temperature, top_p, dll) untuk kontrol kualitas jawaban.
- **Penyimpanan riwayat chat** ke MongoDB (per session atau per user) – opsional dapat diaktifkan dengan toggle.
- **Manajemen state chat** menggunakan Zustand: menyimpan pesan, status loading, error.
- **Data fetching** dengan React Query untuk menangani mutasi dan cache.

### 3.3 Kemudahan Pengguna
- **Copy code block**: Setiap blok kode dalam respons AI dibungkus dalam komponen khusus dengan tombol “Salin” (menggunakan Clipboard API).
- **Respons cepat**: Loading state diatur agar tidak terlalu lama; streaming membuat token pertama muncul dalam hitungan detik.
- **Validasi input** dengan react‑hook‑form + Zod – pesan tidak boleh kosong, maksimal panjang tertentu.
- **Meta Open Graph** agar tautan `https://nexus-ai-rafly.vercel.app` menampilkan thumbnail `thumbnail.png` dan judul yang menarik di media sosial (WhatsApp, Instagram, dll).

### 3.4 Fitur Teknis Tambahan
- **Scroll button** (floating action button) yang hanya muncul ketika konten chat melebini tinggi viewport dan pengguna tidak di bawah.
- **Animasi transisi halaman** (jika ada multiple page) menggunakan Framer Motion.
- **Penyimpanan preferensi** (theme, model params) di localStorage menggunakan Zustand persist.
- **Logging error** yang rapi (dengan format HTTP status) dan fallback UI.

---

## 4. Flowchart Aplikasi (berbasis teks)

```
[User] 
   │
   ├─ Membuka aplikasi → Halaman utama (chat)
   │
   ├─ Mengetik pesan & submit 
   │      ↓
   ├─ React Hook Form (validasi) → Zustand set status loading
   │      ↓
   ├─ API Route Next.js (app/api/chat/route.ts) 
   │      │
   │      ├─ Menerima prompt, menyiapkan payload
   │      ├─ (Opsional) simpan pesan user ke MongoDB
   │      ├─ Panggil NVIDIA API dengan streaming = true
   │      └─ Kembalikan response stream ke client
   │
   ├─ Client menerima stream via fetch/EventSource
   │      ↓
   ├─ Update state pesan bot token per token (Zustand)
   │      ↓
   ├─ Animasi muncul, scroll otomatis ke bawah (jika diaktifkan)
   │      ↓
   ├─ Setelah selesai: simpan pesan bot ke MongoDB (opsional)
   │
   └─ User dapat:
         • Mengirim pesan baru
         • Menyalin kode dari blok
         • Scroll melihat history
         • Klik tombol scroll to bottom
```

**Penjelasan aliran data:**
1. **User** mengirim pesan.
2. **Client** memvalidasi dan menampilkan pesan user langsung di UI.
3. **Request** dikirim ke **API route** Next.js (backend pribadi) agar kredensial NVIDIA tidak terekspos.
4. **API route** memanggil NVIDIA API dengan mode stream, menerima data sebagai stream, dan meneruskannya ke client.
5. **Client** membaca stream, memecah data, dan memperbarui state secara real‑time.
6. **MongoDB** digunakan untuk menyimpan seluruh percakapan (opsional, bisa di‑toggle).

---

## 5. Alur Aplikasi Detail

### 5.1 Inisialisasi
- **Layout.tsx**: Membungkus aplikasi dengan provider React Query, Zustand store, dan Lenis smooth scroll.
- **Global.css**: Mengimpor Tailwind dan menambahkan variabel gradien serta efek glassmorphism.
- **Halaman utama (page.tsx)**: Merender komponen `ChatInterface`.

### 5.2 Komponen Utama
- **`ChatContainer`**: Komponen pembungkus dengan tinggi penuh, background gradien, dan efek blur.
- **`MessageList`**: Scrollable area menggunakan `react-lenis` untuk smooth scroll. Di dalamnya memetakan pesan dari Zustand ke komponen `MessageBubble`.
- **`MessageBubble`**: Menampilkan teks dengan format markdown (menggunakan `react-markdown`) dan mendeteksi blok kode untuk dibungkus komponen `CodeBlock`.
- **`CodeBlock`**: Komponen khusus yang menampilkan kode dengan syntax highlighting (menggunakan `react-syntax-highlighter`) dan tombol copy.
- **`TypingIndicator`**: Animasi tiga titik (Framer Motion) yang muncul saat `isLoading` true.
- **`ChatInput`**: Form dengan react‑hook‑form, tombol kirim (dengan ikon `Send` dari Lucide), dan validasi.
- **`ScrollToBottomButton`**: Tombol bulat dengan ikon panah bawah, muncul saat scroll position tidak di bawah (menggunakan intersection observer).

### 5.3 State Management (Zustand)
```ts
interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  addMessage: (message: Message) => void;
  updateLastBotMessage: (content: string) => void;
  setLoading: (loading: boolean) => void;
  // ... dan seterusnya
}
```

### 5.4 API Route (app/api/chat/route.ts)
- Method `POST` menerima `{ messages, modelParams }`.
- Menyusun payload untuk NVIDIA, termasuk `stream: true`.
- Menggunakan `axios` dengan `responseType: 'stream'` untuk mendapatkan readable stream.
- Mengirim stream langsung ke client dengan `new Response(stream)`.
- Handle error dan kirim status yang sesuai.

### 5.5 MongoDB Integration
- Menggunakan Mongoose untuk mendefinisikan schema `ChatSession` dan `Message`.
- Di API route, setelah pesan diterima lengkap, simpan ke database.
- Alternatif: simpan setiap token? Tidak perlu, cukup setelah selesai agar tidak membebani.

### 5.6 Meta Open Graph
Di file `app/layout.tsx`:
```tsx
export const metadata = {
  title: 'Nexus AI - Chatbot Cerdas',
  description: 'Pengalaman chat AI modern dengan respons cepat dan antarmuka elegan.',
  openGraph: {
    title: 'Nexus AI',
    description: 'Chatbot AI dengan model terbaru dari NVIDIA.',
    url: 'https://nexus-ai-rafly.vercel.app',
    siteName: 'Nexus AI',
    images: [
      {
        url: 'https://nexus-ai-rafly.vercel.app/thumbnail.png',
        width: 1200,
        height: 630,
        alt: 'Nexus AI - Thumbnail',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexus AI',
    description: 'Chatbot AI dengan model terbaru dari NVIDIA.',
    images: ['https://nexus-ai-rafly.vercel.app/thumbnail.png'],
  },
};
```
Pastikan file `public/thumbnail.png` tersedia dengan ukuran minimal 1200x630.

---

## 6. Struktur Folder yang Disarankan
Berikut struktur lengkap agar kode rapi dan mudah dikembangkan:

```
chatbot/
├── app/
│   ├── (chat)/                # Route group untuk halaman chat
│   │   └── page.tsx           # Halaman utama chat
│   ├── api/
│   │   └── chat/
│   │       └── route.ts       # API endpoint untuk chat
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx             # Root layout dengan metadata OG
│   └── providers.tsx          # React Query, Theme, dll provider
├── components/
│   ├── ui/                     # Komponen dari shadcn/ui
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   └── ...
│   ├── chat/
│   │   ├── ChatContainer.tsx
│   │   ├── MessageList.tsx
│   │   ├── MessageBubble.tsx
│   │   ├── CodeBlock.tsx
│   │   ├── TypingIndicator.tsx
│   │   ├── ChatInput.tsx
│   │   └── ScrollToBottomButton.tsx
│   └── icons/                   # Ikon kustom (jika perlu)
├── lib/
│   ├── store/
│   │   └── chatStore.ts        # Zustand store
│   ├── hooks/
│   │   ├── useChatStream.ts    # Custom hook untuk streaming
│   │   └── useScrollToBottom.ts
│   ├── utils/
│   │   ├── cn.ts                # Helper untuk clsx + tailwind-merge
│   │   └── formatDate.ts
│   ├── mongodb/
│   │   ├── connect.ts           # Koneksi MongoDB
│   │   └── models/
│   │       └── ChatSession.ts   # Schema Mongoose
│   └── nvidia/
│       └── client.ts            # Konfigurasi axios untuk NVIDIA
├── public/
│   ├── thumbnail.png
│   └── ...
├── .env.local                    # Variabel lingkungan
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 7. Instalasi & Menjalankan Aplikasi

1. **Clone repositori** dan masuk ke folder.
2. **Instal semua dependensi**:
   ```bash
   npm install
   npm install tailwindcss @tailwindcss/postcss postcss
   npx shadcn-ui@latest init
   npm install lucide-react motion lenis gsap framer-motion clsx tailwind-merge @tanstack/react-query zustand react-hook-form zod @hookform/resolvers axios mongodb mongoose
   ```
3. **Konfigurasi environment**: Buat `.env.local` dengan:
   ```
   NVIDIA_API_KEY=nvapi-xxxxxxxxxx
   MONGODB_URI=mongodb+srv://...
   ```
4. **Jalankan development server**:
   ```bash
   npm run dev
   ```

---

## 8. Kesimpulan
**Nexus** adalah aplikasi chatbot AI yang tidak hanya fungsional tetapi juga memanjakan mata dengan desain modern dan animasi halus. Dengan arsitektur yang terstruktur (Next.js App Router, Zustand, React Query), aplikasi ini siap dikembangkan lebih lanjut, misalnya dengan autentikasi pengguna, fitur multiple model, atau export percakapan. Kode yang ditulis mengikuti best practice dan siap dideploy ke Vercel.

**Catatan Penting:**
- Untuk performa maksimal, pastikan menggunakan **streaming** agar respons cepat.
- **Thumbnail** harus disiapkan di folder `public` dengan nama `thumbnail.png`.
- **Scroll button** dan **copy code** adalah fitur wajib yang sudah diimplementasikan di komponen terpisah.

Dengan panduan ini, tim pengembang dapat langsung mengimplementasikan Nexus sesuai dengan visi awal: aplikasi chatbot AI yang bersih, cepat, dan modern.