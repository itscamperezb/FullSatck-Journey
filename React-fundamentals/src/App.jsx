import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Contadores from "./componentes/Contadores";

function App() {
  return (
    <>
      <Contadores titulo="Mi primer contador" />
      <Contadores titulo="Segundo contador" />
    </>
  );
}

export default App;
