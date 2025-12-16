const password = "Abc12345";

const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

if (regex.test(password)) {
  console.log("Contraseña válida");
} else {
  console.log("Contraseña inválida");
}
