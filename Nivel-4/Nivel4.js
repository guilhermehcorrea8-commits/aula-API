const btnBuscar = document.getElementById("btnBuscar");
const resultado = document.getElementById("resultado");

const listaUsuarios = document.getElementById("listaUsuarios");
const detalhes = document.getElementById("detalhes");

const filtroInput = document.getElementById("filtroPost");
const postsDiv = document.getElementById("posts");

let todosPosts = [];

btnBuscar.addEventListener("click", () => {
  const id = document.getElementById("userId").value;

  fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    .then((res) => res.json())
    .then((user) => {
      resultado.innerHTML = `
        <div class="card">
          <strong>${user.name}</strong><br>
          📞 ${user.phone}
        </div>
      `;
    })
    .catch(() => {
      resultado.innerHTML = "Usuário não encontrado";
    });
});

fetch("https://jsonplaceholder.typicode.com/users")
  .then((res) => res.json())
  .then((users) => {
    users.forEach((user) => {
      const div = document.createElement("div");
      div.classList.add("card");
      div.textContent = user.name;

      div.addEventListener("click", () => {
        detalhes.innerHTML = `
          <div class="card">
            <strong>${user.name}</strong><br>
            📧 ${user.email}<br>
            📞 ${user.phone}<br>
            🏢 ${user.company.name}
          </div>
        `;
      });

      listaUsuarios.appendChild(div);
    });
  });

fetch("https://jsonplaceholder.typicode.com/posts")
  .then((res) => res.json())
  .then((posts) => {
    todosPosts = posts;
    mostrarPosts(posts);
  });

filtroInput.addEventListener("input", () => {
  const texto = filtroInput.value.toLowerCase();

  const filtrados = todosPosts.filter((post) =>
    post.title.toLowerCase().includes(texto)
  );

  mostrarPosts(filtrados);
});

function mostrarPosts(posts) {
  postsDiv.innerHTML = "";

  posts.slice(0, 10).forEach((post) => {
    postsDiv.innerHTML += `
      <div class="card">
        <strong>${post.title}</strong>
      </div>
    `;
  });
}
