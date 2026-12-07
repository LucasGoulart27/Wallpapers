import { useState } from "react";
import { FaMoon, FaSun, FaSearch } from "react-icons/fa";

function App() {
  const[darkMode, setDarkMode] = useState(false);

  // Função de dark mode
  function DarkMode() {
    setDarkMode(!darkMode);
  }

  // Botões
  const buttons = [
    "All",
    "Natureza",
    "Oceano",
    "Minimalista"
  ]
  return(
    <div className={`w-full h-screen transition-all duration-300 ${darkMode ? "bg-gray-700" : "bg-gray-100"}`}>
      <div className={`Menu w-full h-20 flex items-center justify-between p-5 transition-all duration-300 ${darkMode ? "bg-gray-800" : "bg-gray-200"}`}>
        <h1 className="text-3xl text-transparent bg-clip-text bg-linear-to-r from-blue-500 to-purple-500 font-bold">Wallpapers</h1>
        <div className="flex items-center justify-center gap-3">
          <div className="Search w-96 h-10 flex items-center justify-center">
            <input type="text" placeholder="Search wallpaper" className={`w-full h-full p-3 outline-0 rounded-bl-lg rounded-tl-lg border-2 transition-all duration-300 ${darkMode ? "bg-gray-600 border-gray-500 text-white" : "bg-gray-300 border-gray-400"}`}/>
            <button className="w-11 h-10 cursor-pointer bg-blue-600 rounded-br-lg rounded-tr-lg flex items-center justify-center">
              <FaSearch className="text-2xl text-white"/>
            </button>
          </div>
          <button onClick={DarkMode} className={`w-10 h-10 cursor-pointer rounded-full flex items-center justify-center text-2xl border-2 transition-all duration-300 ${darkMode ? "bg-gray-900 text-white border-gray-600" : "bg-gray-300 border-gray-400"}`}>
            {darkMode ? <FaSun/> : <FaMoon/>}
          </button>
        </div>
      </div>
      <div className="w-full h-20 flex items-center justify-between p-5">
        <h1 className={`text-3xl font-bold transition-all duration-300 ${darkMode ? "text-white" : "text-gray-700"}`}>Categorias:</h1>
        <div className="flex items-center justify-center gap-3">
          {buttons.map((btn) => (
            <button key={btn} className={`w-32 h-10 cursor-pointer rounded-lg ${darkMode ? "bg-gray-800 text-white" : "bg-gray-300"}`}>{btn}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App