document.getElementById("btn").addEventListener("click", async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/2");
    const usuario = await response.json();

    document.getElementById("resultado").innerHTML = `
      <p>Nombre: ${usuario.name}</p>
      <p>Email: ${usuario.email}</p>
      <p>Ciudad: ${usuario.address.city}</p>
    `;
  } catch (error) {
    console.error(error);
  }
});
