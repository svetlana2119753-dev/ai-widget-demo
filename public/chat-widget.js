// Create launcher button
const launcher = document.createElement("div");
launcher.id = "ai-launcher";
launcher.innerHTML = "💬";
launcher.style.background = WIDGET_CONFIG.themeColor;
document.body.appendChild(launcher);

// Create chat window
const chatWindow = document.createElement("div");
chatWindow.id = "ai-chat-window";
chatWindow.innerHTML = `
  <div class="ai-header">${WIDGET_CONFIG.assistantName}</div>
  <div class="ai-messages" id="ai-messages"></div>
  <div class="ai-input">
      <input id="ai-input" placeholder="Type a message..." />
      <button id="ai-send">➤</button>
  </div>
`;
document.body.appendChild(chatWindow);

let opened = false;

launcher.onclick = () => {
  opened = !opened;
  chatWindow.style.display = opened ? "flex" : "none";

  if (opened) {
    addBotMessage(WIDGET_CONFIG.welcomeMessage);
  }
};

function addUserMessage(text) {
  const msg = document.createElement("div");
  msg.className = "ai-msg user";
  msg.innerText = text;
  document.getElementById("ai-messages").appendChild(msg);
}

function addBotMessage(text) {
  const msg = document.createElement("div");
  msg.className = "ai-msg bot";
  msg.innerText = text;
  document.getElementById("ai-messages").appendChild(msg);
}

document.getElementById("ai-send").onclick = sendMessage;

function sendMessage() {
  const input = document.getElementById("ai-input");
  const text = input.value.trim();
  if (!text) return;

  addUserMessage(text);
  input.value = "";

  fetch(WIDGET_CONFIG.backendUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: text })
  })
    .then(res => res.json())
    .then(data => addBotMessage(data.reply))
    .catch(() => addBotMessage("Error connecting to server."));
}
