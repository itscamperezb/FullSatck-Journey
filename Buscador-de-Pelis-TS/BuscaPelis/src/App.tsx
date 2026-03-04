import { useState, useEffect } from "react";
import MoviesCarousel from "@/components/MoviesCarousel";
import Header from "@/components/Header";
import Main from "@/components/Main";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const [pelicula, setPelicula] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  function handleChange(input: any) {
    const busqueda = input.target.value;
    setInputValue(busqueda);
  }

  function handleEnter(input: any) {
    const selection = input.key;
    console.log(selection);
    if (selection === "Enter") {
      handleClick();
    }
  }
  function handleClick() {
    setPelicula(inputValue);
    setInputValue("");
  }

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark">
      <Header
        clickDarkMode={() => setDarkMode(!darkMode)}
        onChange={handleChange}
        onClick={handleClick}
        inputValue={inputValue}
        onKeyDown={handleEnter}
      />
      <Main pelicula={pelicula} />
      <MoviesCarousel />
    </div>
  );
}
export default App;
