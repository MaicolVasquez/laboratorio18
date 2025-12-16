const texto = "<h1>Hola</h1>";
const regex = /<[^>]+>/g;

console.log(texto.replace(regex, ""));
