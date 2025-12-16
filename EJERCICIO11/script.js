const texto = "Visita https://openai.com y http://google.com";
const regex = /https:\/\/[^\s]+/g;

console.log(texto.match(regex));
