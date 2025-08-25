import { useState } from "react";
import { getCityWeather } from "../api/weather";
import type { WeatherData } from "../types/weather-api";

interface IWeatherInput {
  handleData: (arg: WeatherData | null) => void;
}

const WeatherInput = ({ handleData }: IWeatherInput) => {
  const [value, setValue] = useState("");

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (value.trim().length > 0) {
      const response = await getCityWeather(value);

      handleData(response);
    }
  };

  return (
    <form className="flex justify-center mb-[50px]">
      <input
        className="w-full max-w-[500px] p-4 rounded-l-md focus:outline-none caret-green-400"
        type="text"
        placeholder="Enter city name..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        name="city"
      />
      <button
        type="button"
        className="bg-green-400 p-4 rounded-md text-xl cursor-pointer"
        onClick={handleClick}
      >
        Get
      </button>
    </form>
  );
};

export default WeatherInput;
