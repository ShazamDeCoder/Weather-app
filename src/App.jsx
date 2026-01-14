import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";

const API_KEY = import.meta.env.VITE_WEATHER_KEY;

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (city) => {
    setLoading(true);
    setWeather(null);

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.cod === "404") {
        alert("City not found");
        setLoading(false);
        return;
      }

      setWeather(data);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  // Dynamic background by weather type
  const getBackgroundImage = () => {
    if (!weather) return "/images/clear.jpg"; // default

    const condition = weather.weather[0].main.toLowerCase();

    switch (condition) {
      case "clear":
        return "/images/Clear.jpg";
      case "clouds":
        return "/images/Clear.jpg";
      case "rain":
        return "/images/Clear.jpg";
      case "drizzle":
        return "/images/Clear.jpg";
      case "snow":
        return "/images/Clear.jpg";
      case "thunderstorm":
        return "/images/Clear.jpg";
      case "mist":
      case "fog":
      case "haze":
        return "/images/mist.jpg";
      default:
        return "/images/clear.jpg";
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center p-6 transition-all duration-700 bg-cover bg-center"
      style={{ backgroundImage: `url(${getBackgroundImage()})` }}
    >
      <h1 className="text-white text-4xl font-bold mb-6">Weather App</h1>

      <SearchBar onSearch={fetchWeather} />

      {loading && <Loader />}

      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;
