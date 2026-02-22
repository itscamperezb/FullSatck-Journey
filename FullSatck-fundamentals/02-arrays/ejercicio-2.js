// EJERCICIO 2 - Métodos de arrays: map, filter, reduce

const productos = [
  { nombre: "Camisa", precio: 30, disponible: true },
  { nombre: "Pantalón", precio: 60, disponible: false },
  { nombre: "Zapatos", precio: 90, disponible: true },
  { nombre: "Gorra", precio: 20, disponible: false },
  { nombre: "Chaqueta", precio: 120, disponible: true },
];
// MAP Y FILTER SON METODOS EXCLUSIVOS DE ARRAYS
// RETO 1 - Usa .filter() para obtener solo los productos disponibles
// filter → devuelve un array igual o más pequeño, porque elimina los que no cumplen la condición.

const productosDisponibles = productos.filter(
  (items) => items.disponible === true,
); // tu código aquí

// RETO 2 - Usa .map() para crear un nuevo array con solo los nombres de los productos disponibles
// map → devuelve un array del mismo tamaño que el original, pero con cada elemento transformado.
const nombresDisponibles = productosDisponibles.map((item) => item.nombre); // tu código aquí

// RETO 3 - Usa .reduce() para calcular el precio total de los productos disponibles
const precioTotal = productosDisponibles.reduce((ac, item) => {
  return ac + item.precio;
}, 0);
// ac es el acumulador, por lo tanto acá solo se almacenará un número, no un objeto
// El acumulador empieza siendo lo que pongas en el valor inicial, y en cada vuelta tú decides qué le sumas, agregas o modificas.
// Siempre pon valor inicial. Sin excepciones. 0 para números, [] para arrays, {} para objetos.
console.log("Productos disponibles:", productosDisponibles);
console.log("Nombres:", nombresDisponibles);
console.log("Total:", precioTotal);
