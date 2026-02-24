import { useState, useEffect } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);
  return (
    <>
      <div className="bg-amber-400 dark:bg-red-400">Wolaaa</div>
      <button onClick={() => setDarkMode(!darkMode)}>Toggle</button>
    </>
  );
}

export default App;
