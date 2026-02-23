const estudiantes = [
  { nombre: "Ana", nota: 85, aprobado: true },
  { nombre: "Luis", nota: 42, aprobado: false },
  { nombre: "María", nota: 91, aprobado: true },
  { nombre: "Pedro", nota: 58, aprobado: false },
  { nombre: "Sara", nota: 76, aprobado: true },
  { nombre: "Juan", nota: 33, aprobado: false },
];

const estudianteAprobados = estudiantes.filter(
  (item) => item.aprobado === true,
);
console.log(estudianteAprobados);

const arrayMayuscula = estudianteAprobados.map((item) =>
  item.nombre.toUpperCase(),
);

const sumaNotaEstudiantes = estudiantes.reduce((ac, nota) => {
  return ac + nota.nota;
}, 0);
const promedioEstudiantes = sumaNotaEstudiantes / estudiantes.length;

const arrayFinal = estudiantes.map((item) => {
  const nuevoArray = `${item.nombre} - ${item.aprobado ? "Aprobado" : "Reprobado"}`;
  return nuevoArray;
});

console.log(sumaNotaEstudiantes);
console.log(promedioEstudiantes);
console.log(arrayMayuscula);
console.log(arrayFinal);
