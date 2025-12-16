async function cargarUsuario() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/10");
    const data = await response.json();

    console.log(data.name);
    console.log(data.username);
    console.log(data.email);
  } catch (error) {
    console.error(error);
  }
}

cargarUsuario();
