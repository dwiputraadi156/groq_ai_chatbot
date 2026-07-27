# 🤖 Aplikasi Groq AI Chatbot

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Groq API](https://img.shields.io/badge/API-Groq_Llama_3.3-orange)

Aplikasi web Chatbot AI modern, ringan, dan responsif yang dibangun menggunakan Vanilla HTML, CSS, dan JavaScript. Ditenagai oleh **Groq Cloud API** (`llama-3.3-70b-versatile`), aplikasi ini mampu memberikan balasan percakapan yang sangat cepat dan cerdas.

---

## ✨ Fitur Utama

* **Respon Super Cepat :** Memanfaatkan mesin inferensi berkecepatan tinggi dari Groq untuk percakapan tanpa *delay*.
* **Integrasi Llama 3.3 70B :** Ditenagai oleh salah satu model Large Language Model (LLM) *open-weights* tercerdas untuk merespons pertanyaan secara akurat.
* **Tampilan Antarmuka Modern :** Desain chat yang bersih lengkap dengan animasi halus dan latar belakang *dark-gradient*.
* **Responsif & Kompatibel :** Tampil sempurna di perangkat desktop maupun *smartphone* (mobile).
* **Aman dari Kebocoran Kunci API :** Dirancang dengan instruksi penanganan API Key di sisi klien untuk mencegah kebocoran secara tidak sengaja.

---

## 📁 Struktur Proyek

```text
groq-ai-chatbot/
│
├── index.html        # Tata letak utama halaman web chat
├── style.css         # Desain tampilan dan animasi
├── script.js         # Logika komunikasi API & pembaruan pesan chat
└── README.md         # Dokumentasi proyek
```
---

## 🚀 How to Run Locally
### 1. Clone Repositori Ini
```bash
git clone [https://github.com/YOUR_USERNAME/groq-ai-chatbot.git](https://github.com/YOUR_USERNAME/groq-ai-chatbot.git)
cd groq-ai-chatbot
```

### 2. Dapatkan API Key Groq Gratis
```text
1. Kunjungi Groq Cloud Console.
2. Buat akun atau masuk dengan akun Anda.
3. Buka menu API Keys lalu klik Create API Key.
4. Salin kode API Key yang muncul (diawali dengan gsk_...).
```

### 3. Konfigurasi API Key
* Buka file script.js menggunakan kode editor (seperti VS Code).
* Ganti teks "PASTE_YOUR_API_KEY_HERE" dengan API Key asli milik Anda:
```bash
const API_KEY = "gsk_...";
```

### 4. Jalankan Aplikasi
Buka file index.html dengan cara klik dua kali, atau buka langsung melalui browser web Anda.
