document.getElementById("btn").addEventListener("click", () => {
  fetch("https://jsonplaceholder.typicode.com/users/2")
    .then(response => response.json())
    .then(usuario => {
      document.getElementById("resultado").innerHTML = `
        <p>Nombre: ${usuario.name}</p>
        <p>Email: ${usuario.email}</p>
        <p>Ciudad: ${usuario.address.city}</p>
      `;
    });
});
