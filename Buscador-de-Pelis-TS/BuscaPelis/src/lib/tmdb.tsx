const TOKEN = import.meta.env.VITE_READ_ACCESS_TOKEN;
const popularListUrl: string = "https://api.themoviedb.org/3/movie/popular";
// const postersUrl: string = "https://api.themoviedb.org/3/configuration";
const topRatedUrl: string = "https://api.themoviedb.org/3/movie/top_rated";
const buscarPelisUrl: string =
  "https://api.themoviedb.org/3/search/movie?query=";
const upComingUrl = "https://api.themoviedb.org/3/movie/upcoming";

export async function buscarPeli(soli: string) {
  try {
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${TOKEN}`,
      },
    };

    const data = await fetch(buscarPelisUrl + soli, options);
    const dataJson = data.json();
    console.log(dataJson);
    return dataJson;
  } catch (error) {
    console.log("nada pai, no sirve o no está la peli");
  }
}

export async function pelisAleatorias() {
  try {
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${TOKEN}`,
      },
    };

    const data = await fetch(popularListUrl, options);
    const dataJson = data.json();

    return dataJson;
  } catch (error) {
    console.log(error);
    return "Algo salió mal mano";
  }
}

// export async function posters() {
//   try {
//     const options = {
//       method: "GET",
//       headers: {
//         accept: "application/json",
//         Authorization: `Bearer ${TOKEN}`,
//       },
//     };
//     const data = await fetch(postersUrl, options);
//     const dataJson = data.json();
//   } catch (error) {
//     console.log("no sirven los posters");
//   }
// }

export async function topRated() {
  try {
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${TOKEN}`,
      },
    };

    const data = await fetch(topRatedUrl, options);
    const dataJson = data.json();

    return dataJson;
  } catch (error) {
    console.log("no sirven los top rated");
  }
}

export async function upComing() {
  try {
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${TOKEN}`,
      },
    };

    const data = await fetch(upComingUrl, options);
    const dataJson = data.json();
    return dataJson;
  } catch (error) {
    console.log("está malo");
  }
}
