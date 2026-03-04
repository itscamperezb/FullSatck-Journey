import { useEffect, useState } from "react";
import { pelisAleatorias, topRated, upComing } from "@/lib/tmdb";
import { Skeleton } from "./ui/skeleton";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface Pelicula {
  id: number;
  title: string;
  poster_path: string;
  overview: string;
  vote_average: number;
  release_date: string;
}
interface ListasPeliculas {
  populares: Pelicula[];
  topRated: Pelicula[];
  upComing: Pelicula[];
}
export default function MoviesCarousel() {
  const [objectArrayPeliculas, setArrayPeliculas] = useState<ListasPeliculas>({
    populares: [],
    topRated: [],
    upComing: [],
  });
  const [cargando, setCargando] = useState(true);
  useEffect(() => {
    async function buscarListados() {
      try {
        const pelisPopulares = await pelisAleatorias();
        const topRatedResult = await topRated();
        const upComingResult = await upComing();

        const arrayResults = pelisPopulares.results;
        const topRatedList = topRatedResult.results;
        const upComingList = upComingResult.results;

        setArrayPeliculas({
          populares: [...arrayResults],
          topRated: [...topRatedList],
          upComing: [...upComingList],
        });
      } catch (error) {
        console.log("no carga");
      } finally {
        setCargando(false);
      }
    }

    buscarListados();
  }, []);

  const carouselClases =
    "basis-1/2 pl-1 max-sm:basis-1/3 sm:basis-1/3 md:basis-1/5 lg:basis-1/6 xl:basis-1/8";

  return (
    <main className="grid-cols-1 w-full">
      <section id="populares" className="flex flex-col justify-center pb-8">
        <h1 className="ml-8 my-4 text-2xl">Populares</h1>
        <Carousel className="w-[90%] place-self-center">
          {cargando ? (
            <CarouselContent className="-ml-1">
              {Array.from({ length: 6 }).map((_, index) => (
                <CarouselItem key={index} className={carouselClases}>
                  <div className="p-1">
                    <Skeleton className="rounded-full"></Skeleton>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          ) : (
            <CarouselContent className="-ml-1">
              {objectArrayPeliculas.populares.map((peli, index) => (
                <CarouselItem key={index} className={carouselClases}>
                  <div className="p-1">
                    <div className="relative">
                      <img
                        src={`https://image.tmdb.org/t/p/w500/${peli.poster_path}`}
                        alt={`${peli.title}`}
                        className="object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-3">
                        <span className="text-2xl font-semibold">
                          {peli.title}
                        </span>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          )}
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>

      <section id="top-rated" className="flex flex-col justify-center pb-8">
        <h1 className="ml-8 my-4 text-2xl">Top Rated</h1>
        <Carousel className="w-[90%] place-self-center">
          <CarouselContent className="-ml-1">
            {objectArrayPeliculas.topRated.map((peli, index) => (
              <CarouselItem key={index} className={carouselClases}>
                <div className="p-1">
                  <div className="relative">
                    <img
                      src={`https://image.tmdb.org/t/p/w500/${peli.poster_path}`}
                      alt={`${peli.title}`}
                      className="object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-3">
                      <span className="text-2xl font-semibold">
                        {peli.title}
                      </span>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>

      <section id="UpComing" className="flex flex-col justify-center pb-8">
        <h1 className="ml-8 my-4 text-2xl">UpComing</h1>
        <Carousel className="w-[90%] place-self-center">
          <CarouselContent className="-ml-1">
            {objectArrayPeliculas.upComing.map((peli, index) => (
              <CarouselItem key={index} className={carouselClases}>
                <div className="p-1">
                  <div className="relative">
                    <img
                      src={`https://image.tmdb.org/t/p/w500/${peli.poster_path}`}
                      alt={`${peli.title}`}
                      className="object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-3 w-full h-1/4">
                      <span className="text-xl font-semibold ">
                        {peli.title}
                      </span>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>
    </main>
  );
}

export type { Pelicula, ListasPeliculas };
