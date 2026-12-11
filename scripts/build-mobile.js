const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "mobile");

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
fs.copyFileSync(path.join(root, "miss_priti.jpg"), path.join(output, "miss_priti.jpg"));

const html = `<!doctype html>
<html lang="hi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#b63e74">
  <title>Miss Priti</title>
  <style>
    :root { color-scheme: light; font-family: system-ui, -apple-system, sans-serif; }
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; background: linear-gradient(135deg, #fff4f7, #edf5ff); }
    .chat { height: 100vh; height: 100dvh; display: grid; grid-template-rows: auto 1fr auto; background: white; }
    header { display: flex; align-items: center; gap: 12px; padding: calc(12px + env(safe-area-inset-top)) 16px 12px; color: white; background: #b63e74; }
    header img { width: 48px; height: 48px; object-fit: cover; object-position: center 28%; border: 2px solid white; border-radius: 50%; }
    header strong, header small { display: block; }
    #messages { overflow-y: auto; padding: 18px 14px; background: #fafafa; }
    .message { max-width: 82%; margin-bottom: 10px; padding: 10px 12px; border-radius: 14px; line-height: 1.4; word-wrap: break-word; }
    .bot { background: #f0e7f1; border-bottom-left-radius: 4px; }
    .user { margin-left: auto; color: white; background: #b63e74; border-bottom-right-radius: 4px; }
    form { display: flex; gap: 8px; padding: 12px 12px calc(12px + env(safe-area-inset-bottom)); border-top: 1px solid #eee; }
    input { flex: 1; min-width: 0; padding: 12px; border: 1px solid #ddd; border-radius: 10px; font: inherit; }
    button { border: 0; border-radius: 10px; padding: 0 16px; color: white; background: #b63e74; font: inherit; }
  </style>
</head>
<body>
  <main class="chat">
    <header>
      <img src="miss_priti.jpg" alt="Miss Priti">
      <div><strong>Miss Priti</strong><small>AI Chat Assistant</small></div>
    </header>
    <section id="messages" aria-live="polite">
      <div class="message bot">Namaste! Main Miss Priti hoon. Baat cheezein shuru karein.</div>
    </section>
    <form id="chat-form">
      <input id="message" maxlength="500" autocomplete="off" placeholder="Yahan message likhein..." aria-label="Message">
      <button type="submit">Send</button>
    </form>
  </main>
  <script>
    const form = document.querySelector("#chat-form");
    const input = document.querySelector("#message");
    const messages = document.querySelector("#messages");

    function reply(text) {
      const value = text.trim().toLowerCase();
      if (!value) return "Kuch likhiye, main aapki madad ke liye yahan hoon.";
      if (/\\b(bye|goodbye|alvida|tata)\\b/.test(value)) return "Alvida! Aapka din acha rahe.";
      if (/\\b(thank you|thanks|dhanyavad|shukriya)\\b/.test(value)) return "You're welcome! Aur koi sawal ho to zaroor poochhiye.";
      if (/what is your name|tumhara naam|naam kya|who are you/.test(value)) return "Main Miss Priti hoon, aapki dost aur chatbot assistant.";
      if (/how are you|kaisi ho|kya haal|haal chaal/.test(value)) return "Main bilkul theek hoon! Aap bataiye, aap kaise hain?";
      if (/help|madad|sahayata/.test(value)) return "Main greetings, simple questions aur general conversation mein madad kar sakti hoon.";
      if (/\\b(hello|hi|hey|namaste|hii|hola)\\b/.test(value)) return "Namaste! Main Miss Priti hoon. Aaj main aapki kya madad kar sakti hoon?";
      if (value.includes("?")) return "Aapka sawal interesting hai. Thoda aur detail dein, taaki main behtar jawab de sakun.";
      return "Samajh gayi. Aap thoda aur detail batayein.";
    }

    function addMessage(text, type) {
      const bubble = document.createElement("div");
      bubble.className = "message " + type;
      bubble.textContent = text;
      messages.appendChild(bubble);
      messages.scrollTop = messages.scrollHeight;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = input.value.trim();
      if (!message) return;
      addMessage(message, "user");
      input.value = "";
      addMessage(reply(message), "bot");
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(output, "index.html"), html);
