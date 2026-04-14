async function CarregarUsuarios() {
  let Response = await fetch("https://dog.ceo/api/breeds/image/random");
  let data = await Response.json();
  console.log(data.massage);
  let imgDog = document.getElementById("my-dog");
  imgDog.src = data.message;
}

let botao = document.getElementById("btn-dog");

botao.addEventListener("click", CarregarUsuarios);
 