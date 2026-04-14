const usuariosDiv = document.getElementById("usuarios");
const detalhesDiv = document.getElementById("detalhes");
const statusDiv = document.getElementById("status");
const buscaInput = document.getElementById("busca");

let usuarios = [];

carregarUsuarios();

async function carregarUsuarios() {
  statusDiv.textContent = "Carregando...";
  usuariosDiv.innerHTML = "";
  detalhesDiv.innerHTML = "";

  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!res.ok) throw new Error("Erro na API");

    const dados = await res.json();
    usuarios = dados;

    statusDiv.textContent = "";
    renderUsuarios(dados);

  } catch (erro) {
    statusDiv.textContent = "Erro ao carregar dados";
    console.error(erro);
  }
}

function renderUsuarios(lista) {
  usuariosDiv.innerHTML = "";

  lista.forEach(user => {
    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <strong>${user.name}</strong><br>
      ${user.email}
    `;

    div.addEventListener("click", () => {
      mostrarDetalhes(user);
    });

    usuariosDiv.appendChild(div);
  });
}

function mostrarDetalhes(user) {
  detalhesDiv.innerHTML = `
    <div class="detalhe-card">
      <h3>${user.name}</h3>
      📧 ${user.email}<br>
      📞 ${user.phone}<br>
      🌆 ${user.address.city}<br>
      🏢 ${user.company.name}
    </div>
  `;
}

buscaInput.addEventListener("input", () => {
  const texto = buscaInput.value.toLowerCase();

  const filtrados = usuarios.filter(user =>
    user.name.toLowerCase().includes(texto)
  );

  renderUsuarios(filtrados);
});