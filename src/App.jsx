import React, { useState } from 'react';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
console.log(API_KEY);

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  async function handleSearch(event) {
    event.preventDefault();

    if (!city.trim()) {
      setError('Please enter a city name.');
      setWeather(null);
      return;
    }

    if (!API_KEY) {
      setError('Missing API key.');
      setWeather(null);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city.trim(),
        )}&units=metric&appid=${API_KEY}`,
      );

      if (!response.ok) {
        if (response.status === 404) {
          setError('You have entered an invalid city.');
        } else {
          setError('Could not fetch weather. Please try again.');
        }
        setWeather(null);
        return;
      }

      const data = await response.json();

      setWeather({
        name: data.name,
        country: data.sys?.country,
        temp: Math.round(data.main?.temp),
        feelsLike: Math.round(data.main?.feels_like),
        description: data.weather?.[0]?.description,
        icon: data.weather?.[0]?.icon,
      });
    } catch (err) {
      setError('Could not reach the weather service.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="overlay">
        <div className="card">
          <div className="card-header">
            <div className="cloud-logo" aria-hidden="true">
              ☁
            </div>
            <h1 className="title">Weather App</h1>
            <p className="subtitle">
              Type a city and get the current weather instantly.
            </p>
          </div>

          <form onSubmit={handleSearch} className="form">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name (e.g. Delhi)"
              className="input"
            />
            <button type="submit" className="button" disabled={loading}>
              {loading ? 'Searching...' : 'Search Weather'}
            </button>
          </form>

          {error && <div className="error">{error}</div>}

          {weather && (
            <div className="result">
              <div className="result-main">
                <div>
                  <div className="result-city">
                    {weather.name}
                    {weather.country ? `, ${weather.country}` : ''}
                  </div>
                  <div className="result-description">
                    {weather.description}
                  </div>
                </div>

                {weather.icon && (
                  <img
                    className="result-icon"
                    alt={weather.description || 'Weather icon'}
                    src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                  />
                )}
              </div>

              <div className="result-temp">
                <span className="temp">{weather.temp}°C</span>
                <span className="feels-like">
                  Feels like {weather.feelsLike}°C
                </span>
              </div>
            </div>
          )}

          <div className="footer">
            <span>Made with</span>
            <span className="footer-logo react-logo">⚛ React</span>
            <span>using</span>
            <span className="footer-logo">OpenWeather</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

