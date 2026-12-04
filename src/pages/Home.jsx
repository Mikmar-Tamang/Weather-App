import { useEffect, useState } from "react";
import {
  locations,
  getWeather,
  getWeatherCondition
} from "../services/weatherAPI";

// Display weather for the selected Nepal location.
function Home() {
  const [selectedCity, setSelectedCity] = useState(locations[0]);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Load fresh weather whenever the selected location changes.
    async function fetchWeather() {
      try {
        setLoading(true);
        setError("");
        const data = await getWeather(
          selectedCity.latitude,
          selectedCity.longitude
        );
        setWeather(data);
      } catch (error) {
        console.error("Error fetching weather data:", error);
        setError("Unable to fetch weather data.");
      } finally {
        setLoading(false);
      }
    }
    fetchWeather();
  }, [selectedCity]);

  // Update the selected location from the dropdown.
  function handleCityChange(event) {
    const city = locations.find(
      (location) => {
        // Find the location matching the selected option.
        return location.name === event.target.value;
      }
    );
    setSelectedCity(city);
  }

  return (
    <div className="home">

      <h1>Nepal Weather Dashboard</h1>

      <p>Check the current weather of different locations.</p>

      <label htmlFor="city">Select Location:</label>

      <select
        id="city"
        value={selectedCity.name}
        onChange={handleCityChange}
      >
        {locations.map((location) => (
          /* Render one dropdown option for each location. */
          <option key={location.name} value={location.name}>
            {location.name}
          </option>
        ))}
      </select>

      {loading && <p>Loading weather...</p>}

      {error && <p>{error}</p>}

      {!loading && weather && (
        <div className="weather-card">
          <h2>{selectedCity.name}</h2>

          <h1>
            {weather.temperature_2m} °C / {weather.temperature_fahrenheit.toFixed(1)} °F
          </h1>

          <p>
            Condition: {getWeatherCondition(weather.weather_code)}
          </p>

          <p>
            Humidity: {weather.relative_humidity_2m}%
          </p>

          <p>
            Wind Speed: {weather.wind_speed_10m} km/h
          </p>
        </div>
      )}

    </div>
  );
}

export default Home;