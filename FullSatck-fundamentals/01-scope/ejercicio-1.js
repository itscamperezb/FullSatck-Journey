// EJERCICIO 1 - Scope y diferencias entre var, let, const

// var nombre = "Juan";
// let edad = 25;
// const pais = "Colombia";

// function saludar() {
//   var nombre = "Pedro";
//   let edad = 30;

//   console.log("Dentro de la función:");
//   console.log("nombre:", nombre);
//   console.log("edad:", edad);
// }

// saludar();

// console.log("Fuera de la función:");
// console.log("nombre:", nombre);
// console.log("edad:", edad);

var nombre = "Juan";

if (true) {
  var nombre = "Pedro";
  console.log("Dentro del if:", nombre);
}

console.log("Fuera del if:", nombre);

let edad = 25;

if (true) {
  let edad = 30;
  console.log("Dentro del if:", edad);
}

console.log("Fuera del if:", edad);
