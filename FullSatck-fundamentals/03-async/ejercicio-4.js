// EJERCICIO 4 - Consumiendo una API real

import fetch from "node-fetch";

// Vamos a usar esta API gratuita que devuelve info de países
// https://restcountries.com/v3.1/name/{nombre}

async function buscarPais(nombre) {
  try {
    const respuesta = await fetch(
      `https://restcountries.com/v3.1/name/${nombre}`,
    );
    const datos = await respuesta.json();

    const pais = datos[0];

    const moneda = Object.values(pais.currencies)[0];

    // console.log(JSON.stringify(pais, null, 2));
    console.log(datos);
    // console.log("🌍 País:", pais.name.common);
    // console.log("🏙️ Capital:", pais.capital[0]);
    // console.log("👥 Población:", pais.population);
    // console.log("🗺️ Región:", pais.region);
    // console.log(`🪙 moneda: ${moneda.symbol} name: ${moneda.name}`);
    // console.log("idioma:", Object.values(pais.languages)[0]);
  } catch (error) {
    console.log("❌ Error:", error);
  }
}

buscarPais("Colombia");
