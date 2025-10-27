class Usuario {
  constructor(nombre, email) {
    this.nombre = nombre;
    this.email = email;
  }

  static validarEmail(email) {
    return email.includes("@");
  }

  saludar() {
    return `Hola, mi nombre es ${this.nombre}`;
  }
}

const usuario1 = new Usuario("Juan", "juan/gmail.com");
document.write(`Nombre: ${usuario1.nombre} <br>`);
document.write(`Email: ${usuario1.email} <br>`);
document.write(`Email válido: ${Usuario.validarEmail(usuario1.email)} <br>`);

const maria = new Usuario("Maria", "maria@hotmail.com");
document.write(`Nombre: ${maria.nombre} <br>`);
document.write(`Email: ${maria.email} <br>`);
document.write(`Email válido: ${Usuario.validarEmail(maria.email)} <br>`);
document.write(maria.saludar());
