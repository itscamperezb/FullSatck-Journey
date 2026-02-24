import { useState } from "react";
export default function Contadores({ titulo }) {
  const [numero, setNumero] = useState(0); // 👈 estado propio

  return (
    <>
      <h2>{titulo}</h2>
      <h3>{numero}</h3>
      <button onClick={() => setNumero(numero + 1)}>Sumar</button>
      <button onClick={() => setNumero(numero - 1)}>Restar</button>
    </>
  );
}
