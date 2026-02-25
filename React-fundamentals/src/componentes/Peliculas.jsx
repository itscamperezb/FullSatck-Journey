import { useState, useEffect } from "react";

export default function Peliculas({ solicitud }) {
  const [cargando, setCargando] = useState(true);
  const [peliculaEncontrada, setPeliculaEncontrada] = useState(null);

  useEffect(() => {
    if (solicitud.trim() === "") {
      console.log("haz bien la consulta, escribe algo");
    } else {
      async function consulta(buscar) {
        const apiKey = "89dccc57";
        const url = `http://www.omdbapi.com/?t=${buscar}&apikey=${apiKey}&`;

        try {
          const data = await fetch(url);
          const dataJson = await data.json();
          const titulo = dataJson.Title;

          console.log(titulo);
          //   setPeliculaEncontrada(titulo);
          //   console.log(dataJson);
          setPeliculaEncontrada(dataJson);
          setCargando(false);
        } catch (error) {
          setCargando(false);
          console.log("se encontró un error");
        }
      }
      consulta(solicitud);
    }
  }, [solicitud]);

  return (
    <div>
      {cargando ? (
        <p>Cargando...</p>
      ) : (
        <div>
          <h2>{peliculaEncontrada.Title}</h2>
          <p>{peliculaEncontrada.Year}</p>
          <img src={peliculaEncontrada.Poster} alt={peliculaEncontrada.Title} />
        </div>
      )}
    </div>
  );
}
