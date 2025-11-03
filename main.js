// let nombre = "Juan";
// let apellido = "Pérez";

// let nombreCompleto = nombre.concat(" ", apellido);

// document.write("Nombre completo: " + nombreCompleto);

// let saludo =
//   "Hola como está toda la clase mejor que la clase pasada? y ustedes me responden: La verdad que la clase pasada fue un embole, pero esta clase está buena. Nos vemos mañana.";
// let resultado = saludo.endsWith("Hola");
// let coincide = saludo.includes("mañana");
// let posicion = saludo.lastIndexOf("clase");

// document.write("¿El saludo empieza con 'Hola'? " + resultado + "<br> ");
// document.write("Existe la palabra clase? " + coincide + "<br> ");
// document.write("Dónde está la palabra clase? " + posicion + "<br> ");
// let numeros = "123";
// document.write(numeros.padStart(6, "0") + "<br>");
// document.write(numeros.padEnd(6, "0") + "<br>");
// document.write(numeros.repeat(2) + "<br>");

// let nuevoSaludo = saludo.split(" ");
// for (let i = 0; i < nuevoSaludo.length; i++) {
//   document.write(nuevoSaludo[i] + "<br>");
// }

// document.write(nuevoSaludo[3] + "<br>");
// let nuevaCadena = saludo.substring(0, 10);
// document.write(nuevaCadena + "<br>");
// let saludoEnMinusculas = saludo.toLowerCase();
// document.write(saludoEnMinusculas + "<br>");
// let saludoEnMayusculas = saludo.toUpperCase();
// document.write(saludoEnMayusculas + "<br>");
// let numerosSinEspacio = numeros.trim();
// let numerosSinEspacioI = numeros.trimStart();
// let numerosSinEspacioF = numeros.trimEnd();
// document.write(numerosSinEspacio + "<br>");
// document.write(numeros.length + "<br>");
// document.write(numerosSinEspacio.length + "<br>");
// document.write(numerosSinEspacioI.length + "<br>");
// document.write(numerosSinEspacioF.length + "<br>");

// let num = 1234;
// let numComoCadena = num.toString();
// document.write(typeof num + "<br>");
// document.write(typeof numComoCadena + "<br>");

// let valor = "4567.89";
// document.write(valor.valueOf() + "<br>");

let personas = ["Juan", "María", "Pedro", "Ana"];

// document.write(personas.pop() + "<br>");
// document.write(personas + "<br>");
// document.write(personas.push("Luis") + "<br>");
// document.write(personas + "<br>");
// document.write(personas.shift() + "<br>");
// document.write(personas + "<br>");
// document.write(personas.unshift("Sofía") + "<br>");
// document.write(personas + "<br>");
// document.write(personas.reverse() + "<br>");
// document.write(personas + "<br>");
// document.write(personas.sort() + "<br>");
// document.write(personas + "<br>");
document.write(personas.splice(1, 0, "Carlos", "Romina", "Ceci") + "<br>");
document.write(personas + "<br>");

let saludos = ["Hola", "Qué tal", "Buenas", "Cómo andás"];
// let juntos = saludos.join("  ");
// document.write(juntos + "<br>");
// document.write(typeof juntos + "<br>");
// document.write(personas.slice(1, 4) + "<br>");
// document.write(personas + "<br>");

let numeros = [10, 20, 30, 40, 50];
// numeros.forEach((num) => {
//   document.write(num + "<br>");
// });

saludos.forEach(function (saludo) {
  document.write(saludo + "<br>");
});

numeros.filter(function (num) {
  document.write(num + "<br>");
});

let salida = numeros.filter((num) => num > 25);

document.write("Números mayores a 25: " + salida + "<br>");
let salida2 = numeros.map((num) => num * 2);
document.write("Números multiplicados por 2: " + salida2 + "<br>");
