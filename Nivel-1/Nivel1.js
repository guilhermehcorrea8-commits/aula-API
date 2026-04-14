const btn = document.getElementById("btnUsuarios");
const usuariosDiv = document.getElementById("usuarios");
const postsDiv = document.getElementById("posts");

btn.addEventListener("click", carregarUsuarios);

function carregarUsuarios() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(dados => {
      usuariosDiv.innerHTML = "";

      dados.forEach(user => {
        usuariosDiv.innerHTML += `
          <div class="card">
            <strong>${user.name}</strong><br>
            ${user.email}
          </div>
        `;
      });
    })
    .catch(() => {
      usuariosDiv.innerHTML = "Erro ao carregar usuários";
    });
}

fetch("https://jsonplaceholder.typicode.com/posts")
  .then(res => res.json())
  .then(posts => {
    postsDiv.innerHTML = "";

    posts.slice(0, 5).forEach(post => {
      postsDiv.innerHTML += `
        <div class="card">
          <strong>${post.title}</strong>
          <p>${post.body}</p>
        </div>
      `;
    });
  })
  .catch(() => {
    postsDiv.innerHTML = "Erro ao carregar posts";
  });