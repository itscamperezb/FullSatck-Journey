import { Search } from "lucide-react";
import CineDaseLogo from "../assets/CineDase.png";

export default function Header(props: any) {
  return (
    <header className="bg-bg-light dark:bg-bg-dark flex justify-between px-8">
      <img className="w-1/6 h-full" src={CineDaseLogo} alt="Logo"></img>

      <div className="flex justify-around items-center size-1/3">
        <input
          name="buscador"
          className="text-text-light dark:text-text-dark bg-bg-light/10 dark:bg-bg-dark/40 p-2 m-2 border-text-light"
          type="text"
          placeholder="Busca tu peli favorita"
          value={props.inputValue}
          onChange={props.onChange}
          onKeyDown={props.onKeyDown}
        />
        <Search
          className="text-text-light dark:text-text-dark min-w-16"
          onClick={props.onClick}
        />
        <button
          className="text-text-light dark:text-text-dark"
          onClick={props.clickDarkMode}
        >
          Toggle
        </button>
      </div>
    </header>
  );
}
