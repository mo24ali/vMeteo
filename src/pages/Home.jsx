import { useState } from "react";
import Search from "../components/Search";
import WeatherCard from "../components/WeatherCard";
import Forecast from "../components/Forecast";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { getWeather, getForecast } from "../services/api";
import "../App.css";

export default function Home() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (city) => {
    setLoading(true);
    setError("");

    try {
      const w = await getWeather(city);
      const f = await getForecast(city);

      if (w.cod !== 200) {
        setError("City not found");
        setWeather(null);
        setForecast(null);
      } else {
        setWeather(w);
        setForecast(f);
      }
    } catch (err) {
      setError("Error fetching data");
    }

    setLoading(false);
  };

  return (
    <div className="home-container">
      <h1>Weather App</h1>
      <Search onSearch={handleSearch} />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      <WeatherCard data={weather} />
      <Forecast data={forecast} />
    </div>
  );
}