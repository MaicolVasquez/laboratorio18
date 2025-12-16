function cargarUsuario() {
  fetch("https://jsonplaceholder.typicode.com/users/10")
    .then(response => response.json())
    .then(data => {
      console.log(data.name);
      console.log(data.username);
      console.log(data.email);
    })
    .catch(error => console.error(error));
}

cargarUsuario();
