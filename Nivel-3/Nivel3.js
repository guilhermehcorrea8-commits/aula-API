const btn = document.getElementById("btnCarregar");
const statusDiv = document.getElementById("status");
const usuariosDiv = document.getElementById("usuarios");

btn.addEventListener("click", carregarUsuarios);

async function carregarUsuarios() {
  statusDiv.textContent = "Carregando...";
  usuariosDiv.innerHTML = "";

  try {
    const resposta = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!resposta.ok) {
      throw new Error("Erro na requisição");
    }

    const usuarios = await resposta.json();

    statusDiv.textContent = ""; 

    usuariosDiv.classList.add("grid");

    usuarios.forEach(user => {
      usuariosDiv.innerHTML += `
        <div class="card">
          <strong>${user.name}</strong><br>
          📧 ${user.email}<br>
          📍 ${user.address.city}
        </div>
      `;
    });

  } catch (erro) {
    statusDiv.textContent = "Erro ao carregar dados";
    console.error(erro);
  }
}


async function fetchComErro() {
  try {
    const resposta = await fetch("https://jsonplaceholder.typicode.com/usuarios_errado");

    if (!resposta.ok) {
      throw new Error("URL inválida");
    }

    const dados = await resposta.json();
    console.log(dados);

  } catch (erro) {
    statusDiv.textContent = "Erro ao carregar dados";
    console.error("Erro simulado:", erro);
  }
}

fetchComErro();