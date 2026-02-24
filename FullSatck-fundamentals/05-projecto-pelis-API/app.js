const input = document.getElementById("input");
const buscar = document.getElementById("buscar");
const resultado = document.getElementById("resultado");

const apiKey = "89dccc57";

async function buscarPeli(peli) {
  if (peli.trim() === "") {
    document.getElementById("resultado").innerHTML = "No está esa peli";
    return;
  } else {
    try {
      const data = await fetch(
        `http://www.omdbapi.com/?t=${peli}&apikey=${apiKey}&`,
      );

      //   const imagen = await fetch(`http://img.omdbapi.com/?apikey=${apiKey}&`);

      //   const imagenJson = await imagen.json();
      const dataJson = await data.json();

      console.log(dataJson);

      const poster = dataJson.Poster;
      const titulo = dataJson.Title;
      const year = dataJson.Year;
      const director = dataJson.Director;
      const actores = dataJson.Actors;
      const ratings = dataJson.Ratings[0].Value;
      const sinopsis = dataJson.Plot;
      const portada = console.log(ratings);

      document.getElementById("titulo").innerHTML = `${titulo}`;
      document.getElementById("year").innerHTML = `${year}`;
      document.getElementById("director").innerHTML = `${director}`;
      document.getElementById("actores").innerHTML = `${actores}`;
      document.getElementById("sinopsis").innerHTML = `${sinopsis}`;
      document.getElementById("imagen").src = poster;

      console.log(sinopsis);
      console.log(portada);
      console.log(poster);
    } catch (error) {
      console.log("no existe esa peli cole");
    }
  }
}
buscar.addEventListener("click", () => {
  buscarPeli(input.value);
});
