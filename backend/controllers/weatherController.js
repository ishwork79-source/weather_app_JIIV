const axios = require("axios");

// ============== CURRENT WEATHER ==============
exports.getWeather = async (req, res) => {
  try {
    const city = req.query.city;
    
    if (!city) {
      return res.status(400).json({ 
        success: false,
        message: "City name is required" 
      });
    }

    console.log("🌍 Fetching weather for:", city);

    const apiKey = process.env.WEATHER_API_KEY;
    
    // Get current weather
    const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const currentResponse = await axios.get(currentUrl);
    
    // Get 5-day forecast
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
    const forecastResponse = await axios.get(forecastUrl);
    
    // Process 5-day forecast (one per day)
    const dailyForecasts = [];
    const uniqueDays = new Set();
    
    for (const item of forecastResponse.data.list) {
      const date = new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' });
      
      if (!uniqueDays.has(date) && dailyForecasts.length < 5) {
        uniqueDays.add(date);
        dailyForecasts.push({
          day: date,
          temp: Math.round(item.main.temp),
          icon: item.weather[0].icon,
          description: item.weather[0].description
        });
      }
    }

    // Format response for frontend
    const weatherData = {
      success: true,
      city: currentResponse.data.name,
      country: currentResponse.data.sys.country,
      temperature: Math.round(currentResponse.data.main.temp),
      feels_like: Math.round(currentResponse.data.main.feels_like),
      humidity: currentResponse.data.main.humidity,
      wind: currentResponse.data.wind.speed,
      description: currentResponse.data.weather[0].description,
      icon: currentResponse.data.weather[0].icon,
      forecast: dailyForecasts
    };

    console.log("✅ Weather data sent for:", city);
    res.json(weatherData);

  } catch (error) {
    console.error("❌ Weather API Error:", error.response?.data || error.message);
    
    if (error.response?.status === 404) {
      res.status(404).json({ 
        success: false,
        message: "City not found. Please check the city name." 
      });
    } else {
      res.status(500).json({ 
        success: false,
        message: "Failed to fetch weather data" 
      });
    }
  }
};
