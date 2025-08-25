import api from "../axios";
import type { WeatherData } from "../types/weather-api";

export async function getCityWeather(city: string) {
  try {
    const { data } = await api.get<WeatherData>("city-weather", {
      params: { city },
    });

    return data;
  } catch (err) {
    console.error("Ошибка при запросе:", err);
    return null;
  }
}
