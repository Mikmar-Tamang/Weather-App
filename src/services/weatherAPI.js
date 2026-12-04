import axios from "axios";

export const locations = [
  {
    name: "Kathmandu",
    latitude: 27.7017,
    longitude: 85.3206
  },
  {
    name: "Pokhara",
    latitude: 28.2669,
    longitude: 83.9685
  },
  {
    name: "Jhapa",
    latitude: 27.1585,
    longitude: 86.4688
  },
  {
    name: "Morang",
    latitude: 26.4525,
    longitude: 87.2718
  },
  {
    name: "Chitwan",
    latitude: 27.6833,
    longitude: 84.4333
  }
];

// Fetch current weather for the given coordinates.
export async function getWeather(latitude, longitude) {
  const response = await axios.get(
    "https://api.open-meteo.com/v1/forecast",
    {
      params: {
        latitude,
        longitude,
        current:
"temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
        timezone: "auto"
      }
    }
  );

  const current = response.data.current;

  return {
    ...current,
    temperature_fahrenheit: (current.temperature_2m * 9) / 5 + 32
  };
}

// Convert a weather code into a readable condition.
export function getWeatherCondition(code) {
  if (code === 0) return "Clear Sky";
  if ([1, 2, 3].includes(code)) return "Cloudy";
  if ([45, 48].includes(code)) return "Fog";
  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
  if ([61, 63, 65, 80, 81, 82].includes(code)) return "Rain";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "Snow";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";

  return "Unknown";
}