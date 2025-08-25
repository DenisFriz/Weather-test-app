import type { WeatherData } from "../types/weather-api";

interface ICityWeather {
  data: WeatherData;
}

const CityWeather = ({ data }: ICityWeather) => {
  const desc = data.description.toLowerCase();

  let bgClass = "bg-gray-100";
  let textClass = "text-gray-800";
  let icon = "🌤️";

  if (desc.includes("snow")) {
    bgClass = "bg-blue-100";
    textClass = "text-blue-900";
    icon = "❄️";
  } else if (desc.includes("rain")) {
    bgClass = "bg-sky-200";
    textClass = "text-sky-900";
    icon = "🌧️";
  } else if (desc.includes("clear") || desc.includes("sun")) {
    bgClass = "bg-yellow-100";
    textClass = "text-yellow-900";
    icon = "☀️";
  }

  return (
    <article className={`p-4 rounded-lg shadow ${bgClass} ${textClass}`}>
      <h2 className="text-4xl font-bold text-gray-800 mb-3">
        {data.city} <span className="text-3xl">{icon}</span>
      </h2>

      <div className="flex flex-col space-y-3 ">
        <p className="flex justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
          <strong className="font-semibold">🌡 Temperature:</strong>
          <span>{data.temperature} °C</span>
        </p>
        <p className="flex justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
          <strong className="font-semibold">☁️ Description:</strong>
          <span className="capitalize">{data.description}</span>
        </p>
        <p className="flex justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
          <strong className="font-semibold">💧 Humidity:</strong>
          <span>{data.humidity} %</span>
        </p>
        <p className="flex justify-between">
          <strong className="font-semibold">💨 Wind Speed:</strong>
          <span>{data.windSpeed} m/s</span>
        </p>
      </div>
    </article>
  );
};
export default CityWeather;
