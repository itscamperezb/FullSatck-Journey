import { useState, useEffect } from "react";
import { buscarPeli } from "@/lib/tmdb";
import { X } from "lucide-react";
type MainProps = {
  pelicula: string;
};
interface Pelicula {
  id: number;
  title: string;
  poster_path: string;
  overview: string;
  vote_average: number;
  release_date: string;
}

export default function Main({ pelicula }: MainProps) {
  const [peliculaEncontrada, setPeliculaEncontrada] = useState<Pelicula | null>(
    null,
  );
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    setPeliculaEncontrada(null);

    async function consultarPeli(pelicula: string) {
      try {
        if (pelicula.trim() === "") {
          console.log("Escribe algoo");
        } else {
          const solicitud = await buscarPeli(pelicula);
          console.log(solicitud);
          setPeliculaEncontrada(solicitud.results[0]);
        }
      } catch (error) {
        console.log("no está sirviendo mi rey");
        setError("No se encontró nada mi rey");
      }
    }
    consultarPeli(pelicula);
  }, [pelicula]);
  console.log(peliculaEncontrada);
  return (
    <div className="text-text-light dark:text-text-dark">
      {peliculaEncontrada ? (
        <section className="flex justify-around items-center relative">
          <div className="w-1/4 h-1/2 m-8">
            <h1 className="text-3xl mb-4">{peliculaEncontrada.title}</h1>
            <img
              className="object-cover"
              src={`https://image.tmdb.org/t/p/w500${peliculaEncontrada.poster_path}`}
              alt={`${peliculaEncontrada.title}`}
            ></img>
          </div>
          <div className="w-1/2">
            <h2 className="text-2xl">Sinopsis</h2>
            <p>{peliculaEncontrada.overview}</p>
          </div>

          <X
            className="absolute top-4 right-12 bg-amber-500 rounded-full hover:bg-amber-600 "
            onClick={() => setPeliculaEncontrada(null)}
          />
        </section>
      ) : (
        <h2>{error}</h2>
      )}
    </div>
  );
}
