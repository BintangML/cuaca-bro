import { useState } from "react";
import axios from "./api/axios";

function App() {
  const [data, setData] = useState({});
  const [location, setLocation] = useState("");

  const API_KEY = import.meta.env.VITE_WEATHER_KEY;

  // 🔥 SEARCH CUACA (ENTER)
  const searchLocation = async (e) => {
    if (e.key === "Enter") {
      try {
        const res = await axios.get(
          `/weather?q=${location}&units=metric&appid=${API_KEY}`
        );

        setData(res.data);
      } catch {
        alert("Kota tidak ditemukan ❌");
      }

      setLocation("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-slate-800 text-white flex flex-col items-center justify-center px-4">

      {/* TITLE */}
      <h1 className="text-5xl font-bold mb-8 tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
        Weather Vision
      </h1>

      {/* INPUT */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 p-3 rounded-2xl shadow-lg">
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          onKeyDown={searchLocation}
          placeholder="Masukkan kota..."
          className="bg-transparent outline-none text-white placeholder-gray-300 px-4 py-2 w-72"
        />
      </div>

      {/* WEATHER CARD */}
      {data.name && (
        <div className="mt-10 w-full max-w-sm backdrop-blur-2xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl text-center transition-all duration-500 hover:scale-105">

          <h2 className="text-2xl tracking-widest">
            {data.name}
          </h2>

          <h1 className="text-7xl font-bold mt-4 bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
            {data.main?.temp.toFixed()}°C
          </h1>

          <p className="uppercase tracking-widest text-blue-300 mt-2">
            {data.weather[0].main}
          </p>

          <div className="flex justify-between mt-8 border-t border-white/10 pt-4 text-sm">
            <div>
              <p className="text-gray-400">Humidity</p>
              <p className="font-bold text-lg">
                {data.main?.humidity}%
              </p>
            </div>

            <div>
              <p className="text-gray-400">Wind</p>
              <p className="font-bold text-lg">
                {data.wind?.speed} MPH
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;