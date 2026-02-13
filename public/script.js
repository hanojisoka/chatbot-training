let history = [];

function addMessage(role, text) {
  const chat = document.getElementById("chat-container");
  const div = document.createElement("div");
  div.classList.add("message");
  div.innerHTML = `<span class="${role}">${role}:</span> ${text}`;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

async function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value;
  if (!message) return;

  addMessage("user", message);
  input.value = "";

  const response = await fetch("/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history }),
  });

  const data = await response.json();

  addMessage("bot", data.reply);

  history.push({ role: "user", content: message });
  history.push({ role: "assistant", content: data.reply });
}

function sendSample(text) {
  document.getElementById("user-input").value = text;
  sendMessage();
}
