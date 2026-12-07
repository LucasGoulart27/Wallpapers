import { useState } from "react";

function App() {
  const[darkMode, setDarkMode] = useState(false);

  // Função de dark mode
  function DarkMode() {
    setDarkMode(!darkMode);
  }
  return(
    <div className={`w-full h-screen transition-all duration-300 ${darkMode ? "bg-gray-700" : "bg-gray-100"}`}>
      <div className={`w-full h-20 flex items-center justify-between p-5 transition-all duration-300 ${darkMode ? "bg-gray-800" : "bg-gray-200"}`}>
        <h1 className="text-3xl text-transparent bg-clip-text bg-linear-to-r from-blue-500 to-purple-500 font-bold">Wallpapers</h1>
        <div>
          <button onClick={DarkMode} className={`w-10 h-10 cursor-pointer rounded-full transition-all duration-300 ${darkMode ? "bg-gray-600" : "bg-gray-400"}`}></button>
        </div>
      </div>
    </div>
  );
}

export default App