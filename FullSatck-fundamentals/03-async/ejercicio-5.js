// 🌍 Colombia | 🏙️ Bogotá | 👥 53,057,212 | 🪙 Colombian peso
// 🌍 Japan | 🏙️ Tokyo | 👥 125,681,593 | 🪙 Japanese yen
// ❌ PaisQueNoExiste: País no encontrado

async function buscarPaises(nombre) {
  try {
    const data = await fetch(
      `https://restcountries.com/v3.1/name/${nombre}?fields=name,capital,population,currencies`,
    );

    const dataJson = await data.json();
    // console.log(dataJson);

    const pais = dataJson[0];
    console.log(
      `🌎${pais.name.common} | 📚 ${pais.capital[0]} | 😁 ${pais.population.toLocaleString()} | 🪙  ${Object.values(pais.currencies)[0].name}`,
    );
  } catch (error) {
    console.log("no encontré na papi");
  }
}

const resultados = await Promise.all([
  buscarPaises("Colombia"),
  buscarPaises("Japan"),
  buscarPaises("Elpapirico"),
]);
