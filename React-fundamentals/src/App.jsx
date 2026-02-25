import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Contadores from "./componentes/Contadores";
import Peliculas from "./componentes/Peliculas";
import Input from "./componentes/Input";

function App() {
  const [pelicula, setPelicula] = useState(""); // resultado de la API
  const [inputValue, setInputValue] = useState("");

  function handleChange(item) {
    let inputValue = item.target.value;

    console.log(inputValue);
    setInputValue(inputValue);
  }

  function handleClick() {
    setPelicula(inputValue);
  }

  return (
    <>
      {/* <Contadores titulo="Mi primer contador" />
      <Contadores titulo="Segundo contador" /> */}
      <Input onChange={handleChange} onClick={handleClick} />
      <Peliculas solicitud={pelicula} />
    </>
  );
}

export default App;
