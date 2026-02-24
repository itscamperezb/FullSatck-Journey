// EJERCICIO 3 - Async/Await

// Esta función simula una llamada a una API que tarda 2 segundos
function obtenerUsuario(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 1) {
        resolve({ id: 1, nombre: "Carlos", email: "carlos@email.com" });
      } else {
        reject("Usuario no encontrado");
      }
    }, 2000);
  });
}

// RETO - Crea una función async que:
// 1. Llame a obtenerUsuario() con id 1 y muestre el resultado
// 2. Llame a obtenerUsuario() con id 99 y maneje el error
async function llamarApi(num) {
  try {
    const res = await obtenerUsuario(num);
    console.log(res);
  } catch (error) {
    console.log(error);
  }
}

llamarApi(99);
