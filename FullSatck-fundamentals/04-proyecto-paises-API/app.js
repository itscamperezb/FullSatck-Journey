const input = document.getElementById("input");
const btnBuscar = document.getElementById("buscar");
const respuesta = document.getElementById("respuesta");

async function buscarPais(pais) {
  if (pais.trim() === "") {
    document.getElementById("respuesta").innerHTML = "Ingresa el nombre ombe";
    return;
  } else {
    try {
      const data = await fetch(`https://restcountries.com/v3.1/name/${pais}`);
      const dataJson = await data.json();
      console.log(dataJson);

      const nombreOficial = dataJson[0].name.official;
      const poblacion = dataJson[0].population.toLocaleString();
      const idioma = Object.values(dataJson[0].languages);
      const capital = dataJson[0].capital[0];
      const moneda = Object.values(dataJson[0].currencies)[0].name;

      // console.log(`Nombre Oficial: ${nombreOficial}`);
      // console.log(`Población: ${poblacion}`);
      // console.log(`Idiomas: ${idioma.map((item) => ` ${item}`)}`);
      // console.log(`Capital: ${capital}`);
      // console.log(`Moneda Oficial: ${moneda}`);

      document.getElementById("nombreOficial").innerHTML =
        `Nombre Oficial: ${nombreOficial}`;
      document.getElementById("poblacion").innerHTML =
        `Población: ${poblacion}`;
      document.getElementById("idioma").innerHTML =
        `Idiomas: ${idioma.join(", ")}`;
      document.getElementById("capital").innerHTML = `Capital: ${capital}`;
      document.getElementById("moneda").innerHTML = `Moneda Oficial: ${moneda}`;
    } catch (error) {
      console.log("no lo encuentro pai");
      document.getElementById("respuesta").innerHTML = "Ese país no está pa";
    }
  }
}
btnBuscar.addEventListener("click", () => {
  buscarPais(input.value);
  console.log("click detectado:", input.value);
});

input.addEventListener("keydown", (e) => {
  e.key === "Enter" && buscarPais(input.value);
});
