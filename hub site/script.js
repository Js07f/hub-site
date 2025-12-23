// 🔥 Firebase (pronto para sync futuro)
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "hub-site.firebaseapp.com",
  projectId: "hub-site",
  messagingSenderId: "XXXX",
  appId: "XXXX"
};

firebase.initializeApp(firebaseConfig);

// =========================
// APP
// =========================
document.addEventListener("DOMContentLoaded", () => {

  // 🔎 Busca estilo Chrome
  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      let q = e.target.value.trim();
      if (!q) return;

      if (q.includes(".") || q.startsWith("http")) {
        if (!q.startsWith("http")) q = "https://" + q;
        window.location.href = q;
      } else {
        window.location.href =
          "https://www.google.com/search?q=" +
          encodeURIComponent(q);
      }
    }
  });

  // 💎 Bolhas premium
  document.addEventListener("mousemove", e => {
    if (Math.random() > 0.65) {
      const b = document.createElement("div");
      b.className = "bubble";
      b.style.left = e.clientX + "px";
      b.style.top = e.clientY + "px";
      document.body.appendChild(b);
      setTimeout(() => b.remove(), 1400);
    }
  });

  // 📦 PWA
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js");
  }

  // =========================
  // Atalhos customizados
  // =========================
  const addBtn = document.getElementById("addShortcutBtn");
  const modal = document.getElementById("shortcutModal");
  const saveBtn = document.getElementById("saveShortcut");
  const shortcutsContainer = document.getElementById("shortcuts");

  addBtn.addEventListener("click", () => {
    modal.style.display = "flex";
  });

  modal.addEventListener("click", e => {
    if (e.target === modal) modal.style.display = "none";
  });

  saveBtn.addEventListener("click", () => {
    const name = document.getElementById("shortcutName").value.trim();
    const url = document.getElementById("shortcutUrl").value.trim();

    if (!name || !url) return;

    const shortcuts =
      JSON.parse(localStorage.getItem("customShortcuts")) || [];

    shortcuts.push({ name, url });
    localStorage.setItem("customShortcuts", JSON.stringify(shortcuts));

    document.getElementById("shortcutName").value = "";
    document.getElementById("shortcutUrl").value = "";

    renderShortcuts();
    modal.style.display = "none";
  });

  function renderShortcuts() {
    const saved =
      JSON.parse(localStorage.getItem("customShortcuts")) || [];

    // 🔴 LIMPA antes de renderizar
    shortcutsContainer
      .querySelectorAll(".custom")
      .forEach(el => el.remove());

    saved.forEach(site => {
      const a = document.createElement("a");
      a.href = site.url;
      a.target = "_blank";
      a.className = "card custom";
      a.innerHTML = `
        <i class="fa-solid fa-link"></i>
        <span>${site.name}</span>
      `;
      shortcutsContainer.appendChild(a);
    });
  }

  renderShortcuts();
});

// Função para adicionar um novo atalho
function adicionarAtalho(nome, url) {
    const atalhos = JSON.parse(localStorage.getItem('atalhos')) || [];
    atalhos.push({ nome, url });
    localStorage.setItem('atalhos', JSON.stringify(atalhos));
    renderizarAtalhos();
}

// Função para renderizar os atalhos
function renderizarAtalhos() {
    const atalhos = JSON.parse(localStorage.getItem('atalhos')) || [];
    const container = document.querySelector('.shortcuts-grid');
    container.innerHTML = ''; // Limpa os atalhos existentes

    atalhos.forEach(atalho => {
        const atalhoElement = document.createElement('a');
        atalhoElement.href = atalho.url;
        atalhoElement.className = 'shortcut';
        atalhoElement.innerHTML = `<div class="shortcut-icon"><!-- Ícone aqui --></div><span class="shortcut-name">${atalho.nome}</span><div class="tooltip">${atalho.nome}</div>`;
        container.appendChild(atalhoElement);
    });
}

// Chamada inicial para renderizar os atalhos salvos
document.addEventListener('DOMContentLoaded', renderizarAtalhos);

// Exemplo de uso: quando o botão de criar for clicado
document.getElementById('botaoCriar').addEventListener('click', () => {
    const nome = prompt('Nome do atalho:');
    const url = prompt('URL do atalho:');
    if (nome && url) {
        adicionarAtalho(nome, url);
    }
});
