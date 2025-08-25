import { useState } from "react";
import WeatherInput from "./WeatherInput";
import type { WeatherData } from "../types/weather-api";
import CityWeather from "./CityWeather";

const WeatherContainer = () => {
  const [data, setData] = useState<WeatherData | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleData = (newData: WeatherData | null) => {
    setData(newData);
    setHasSearched(true);
  };

  return (
    <div className="mt-[100px] max-w-[1200px] px-3 mx-auto">
      <WeatherInput handleData={handleData} />
      {!hasSearched ? null : data ? (
        <CityWeather data={data} />
      ) : (
        <div className="text-red-500 text-3xl text-center">City not found</div>
      )}
    </div>
  );
};

export default WeatherContainer;
