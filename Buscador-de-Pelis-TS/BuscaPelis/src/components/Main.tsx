import { useEffect, useState } from "react";

export default function MainContent(props) {
  const [peliculaEncontrada, setPeliculaEncontrada] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setError(null);
    setPeliculaEncontrada(null);
    if (props.pelicula.trim() === "") {
      setError("Mano, ingresa algo...");
    } else {
      async function buscarPeli() {
        try {
          const apiKey = "89dccc57";
          const data = await fetch(
            `http://www.omdbapi.com/?t=${props.pelicula}&apikey=${apiKey}&`,
          );
          const dataJson = await data.json();
          if (dataJson.Response === "False") {
            setError("no se encuentra mi rey, mira si lo escribiste bien");
          } else {
            setPeliculaEncontrada(dataJson);
            console.log(dataJson);
          }
        } catch (error) {
          setError("no se encuentra mi rey, mira si lo escribiste bien");
        }
      }
      buscarPeli(props.pelicula);
    }
  }, [props.pelicula]);
  return (
    <div className="text-text-light dark:text-text-dark">
      {peliculaEncontrada ? (
        <section>
          <h2>{peliculaEncontrada.Title}</h2>
        </section>
      ) : (
        error
      )}
    </div>
  );
}
