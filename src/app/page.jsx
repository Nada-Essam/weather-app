"use client";
import axios from "axios";
import Forecast from "./components/Forecast";
import TopBar from "./components/TopBar";
import WeatherCard from "./components/WeatherCard";
import { useState, useEffect } from "react";

export default function Home() {
  const [weatherInfo, setWeatherInfo] = useState(null);
  const [forecast, setForecast] = useState(null);

  async function handleSearch(cityName) {
    if (!cityName) return; 

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=4b0d88cc842ffc22232fe0e3f76c810e&units=metric&lang=en`
      );

      const forecastRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=4b0d88cc842ffc22232fe0e3f76c810e&units=metric&lang=en`
      );

      setWeatherInfo(res.data);
      setForecast(forecastRes.data);
    } catch (err) {
      console.error("Error fetching weather data:", err);
    }
  }

  useEffect(() => {
    handleSearch("cairo");
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-300 via-sky-400 to-blue-500">
      <TopBar handleSearch={handleSearch} />
      <WeatherCard data={weatherInfo} />
      <h2 className="text-2xl text-center font-bold text-white mt-10 mb-4">
        5-Day Forecast
      </h2>
      <Forecast data={forecast} />
    </div>
  );
}
