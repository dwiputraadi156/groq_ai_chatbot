const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');


// MASUKKAN API KEY ANDA DI SINI
const API_KEY = "PASTE_YOUR_API_KEY_HERE";

// Endpoint API & Nama Model (Secara default menggunakan Groq API)
const ENDPOINT_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL_NAME = "llama-3.3-70b-versatile";


form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  // 1. Tampilkan pesan pengguna di layar chat
  appendMessage('user', userMessage);
  input.value = '';

  // 2. Validasi Keberadaan API Key
  if (API_KEY.includes("PASTE_YOUR_API_KEY_HERE") || !API_KEY) {
    appendMessage('bot', "⚠️ Harap masukkan API Key milik Anda pada file script.js terlebih dahulu.");
    return;
  }

  try {
    // 3. Mengirim permintaan (Request) ke Endpoint AI
    const res = await fetch(ENDPOINT_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        messages: [
          {
            role: "user",
            content: userMessage
          }
        ]
      })
    });

    const data = await res.json();
    console.log("AI Response:", data);

    // 4. Penanganan Error dari API
    if (data.error) {
      const errorMessage = data.error.message || JSON.stringify(data.error);
      appendMessage('bot', `⚠️ API Error: ${errorMessage}`);
      return;
    }

    // 5. Mengambil balasan teks dari AI dan mencetaknya di layar
    const botReply = data.choices?.[0]?.message?.content || "⚠️ Tidak ada balasan dari AI.";
    appendMessage('bot', botReply);

  } catch (err) {
    appendMessage('bot', `⚠️ System Error: ${err.message}`);
    console.error("System Error Details:", err);
  }
});

/**
 * Memasukkan gelembung pesan baru ke dalam kotak obrolan (Chat Box)
 * @param {string} sender - 'user' atau 'bot'
 * @param {string} text - Pesan teks yang ingin ditampilkan
 */
function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}