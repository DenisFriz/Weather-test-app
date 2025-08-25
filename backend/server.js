import http from "http";
import https from "https";
import url from "url";
import dotenv from "dotenv";

dotenv.config();

const hostname = "127.0.0.1";
const port = 3000;
const API_KEY = process.env.OPENWEATHERMAP_API_KEY;

// Cache
const cache = {};
const CACHE_TTL = 10 * 60 * 1000; // 10 min

// Clear cache every 10 min
setInterval(() => {
  const now = Date.now();
  for (const city in cache) {
    if (now - cache[city].timestamp >= CACHE_TTL) {
      delete cache[city];
    }
  }
}, CACHE_TTL);

function getCityWeather(city, callback) {
  const now = Date.now();
  // If value in cache, we return it
  const key = city.toLowerCase();
  if (cache[key] && now - cache[key].timestamp < CACHE_TTL) {
    console.log(`Cache hit for ${key}`);
    callback(cache[key].data, null);
    return;
  }

  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

  https
    .get(apiUrl, (res) => {
      let data = "";

      res.on("data", (chunk) => {
        data += chunk;
      });

      res.on("end", () => {
        try {
          const parsed = JSON.parse(data);

          if (Number(parsed.cod) !== 200) {
            callback(null, {
              status: Number(parsed.cod) || 400,
              message: parsed.message,
            });
          } else {
            const weatherData = {
              city: parsed.name,
              temperature: parsed.main.temp,
              description: parsed.weather[0].description,
              humidity: parsed.main.humidity,
              windSpeed: parsed.wind.speed,
            };

            // Save to cache
            cache[key] = {
              data: weatherData,
              timestamp: now,
            };

            callback(weatherData, null);
          }
        } catch (error) {
          callback(null, { status: 500, message: "Parsing error" });
        }
      });
    })
    .on("error", (err) => {
      callback(null, { status: 500, message: "Request error: " + err.message });
    });
}

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = url.parse(req.url, true);

  if (parsedUrl.pathname === "/city-weather" && req.method === "GET") {
    const city = parsedUrl.query.city;

    if (!city) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "City parameter is required" }));
      return;
    }

    getCityWeather(city, (weather, error) => {
      if (error) {
        res.writeHead(error.status, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: error.message }));
      } else {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(weather));
      }
    });
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not Found" }));
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
