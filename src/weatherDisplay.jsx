import React from "react";

const WeatherDisplay = () => {
  const weather = {
    temperature: 25, // Hardcoded temperature
    conditions: "Sunny",
  };

  const temperatureStyle = {
    color: weather.temperature > 20 ? "red" : "blue",
    fontSize: "2rem",
    fontWeight: "bold",
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <p style={temperatureStyle}>{weather.temperature}°C</p>
      <p>{weather.conditions}</p>
    </div>
  );
};

export default WeatherDisplay;
