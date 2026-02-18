import React, { useState, useEffect } from "react";
import "./weather.css";

function Weather() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState("London");
  const [unit, setUnit] = useState("C");
  const [error, setError] = useState("");

  // Listen for search from SearchBar component
  useEffect(() => {
    // Get the search input element
    const searchInput = document.querySelector('.search-input');
    
    const handleSearch = () => {
      if (searchInput && searchInput.value.trim() !== "") {
        setCity(searchInput.value.trim());
        setError("");
      }
    };

    // Listen for search icon click
    const searchIcon = document.querySelector('.search-icon');
    if (searchIcon) {
      searchIcon.addEventListener('click', handleSearch);
    }

    // Listen for Enter key
    const handleKeyPress = (e) => {
      if (e.key === 'Enter' && e.target.classList.contains('search-input')) {
        handleSearch();
      }
    };
    document.addEventListener('keypress', handleKeyPress);

    // Listen for unit toggle
    const unitToggle = document.querySelector('.unit-toggle');
    const handleUnitToggle = (e) => {
      setUnit(unit === "C" ? "F" : "C");
    };
    if (unitToggle) {
      unitToggle.addEventListener('click', handleUnitToggle);
    }

    return () => {
      if (searchIcon) searchIcon.removeEventListener('click', handleSearch);
      document.removeEventListener('keypress', handleKeyPress);
      if (unitToggle) unitToggle.removeEventListener('click', handleUnitToggle);
    };
  }, [unit]);

  // Fetch weather from backend
  useEffect(() => {
    const fetchWeather = async () => {
      if (!city) return;
      
      setLoading(true);
      setError("");
      
      try {
        const response = await fetch(`http://localhost:5000/api/weather?city=${city}`);
        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch weather");
        }
        
        if (data.success) {
          setWeatherData(data);
        } else {
          throw new Error(data.message || "Weather data not available");
        }
      } catch (error) {
        console.error("Weather fetch error:", error);
        setError(error.message);
        setWeatherData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  // Convert temperature based on unit
  const convertTemp = (temp) => {
    if (unit === "F") {
      return Math.round((temp * 9/5) + 32);
    }
    return Math.round(temp);
  };

  // Get weather icon URL
  const getIconUrl = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  return (
    <div className="weather-wrapper">
      <div className="container weather-container">
        {loading && (
          <div className="main-box mb-4">
            <h3>Loading weather data for {city}...</h3>
            <div className="spinner-small"></div>
          </div>
        )}

        {error && (
          <div className="main-box mb-4 error-box">
            <h3>⚠️ Error</h3>
            <p>{error}</p>
            <p>Please try another city.</p>
          </div>
        )}

        {!loading && !error && weatherData && (
          <>
            <div className="main-box mb-4">
              <div className="weather-header">
                <h3>{weatherData.city}, {weatherData.country}</h3>
                <img 
                  src={getIconUrl(weatherData.icon)} 
                  alt={weatherData.description}
                  className="weather-icon"
                />
              </div>
              <h4>Today's Weather</h4>
              <p className="temperature">
                <span className="temp-value">{convertTemp(weatherData.temperature)}</span>°{unit}
              </p>
              <p className="description">{weatherData.description}</p>
              <div className="weather-details">
                <div className="detail-item">
                  <span>Feels like</span>
                  <strong>{convertTemp(weatherData.feels_like)}°{unit}</strong>
                </div>
                <div className="detail-item">
                  <span>Humidity</span>
                  <strong>{weatherData.humidity}%</strong>
                </div>
                <div className="detail-item">
                  <span>Wind</span>
                  <strong>{weatherData.wind} km/h</strong>
                </div>
              </div>
            </div>

            <h4 className="forecast-title">5-Day Forecast</h4>
            <div className="row justify-content-center">
              {weatherData.forecast?.map((day, index) => (
                <div className="col-6 col-md-2" key={index}>
                  <div className="small-box">
                    <h5>{day.day}</h5>
                    <img 
                      src={getIconUrl(day.icon)} 
                      alt={day.description}
                      className="forecast-icon"
                    />
                    <p className="forecast-temp">{convertTemp(day.temp)}°{unit}</p>
                    <small className="forecast-desc">{day.description}</small>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {!loading && !error && !weatherData && (
          <div className="main-box mb-4">
            <h3>🔍 Search for a city to see weather</h3>
            <p>Try: London, Tokyo, New York, Mumbai</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;