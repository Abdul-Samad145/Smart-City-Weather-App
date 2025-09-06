import React, { useState } from "react";
import axios from "axios";

import "./App.css"



 function App() {


  const [city, setCity] = useState("");
  const [info, setInfo] = useState(null);


  const API_KEY = "Enter your API key here of weatherapi.com"; 


  const getInfo = async () => {
    if (!city) {
      alert("Enter a city name");
      return;
    }

    try {
      const res = await axios.get(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`
      );
      setInfo(res.data);

    } catch (err) {
      alert("City not found or error getting data");
      setInfo(null);
    }
  };


  return (
    <div className="app">
      <h2 className="title">Smart City  Weather App</h2>




<div className="input">
  <input
    type="text"
    value={city}
    onChange={(e) => setCity(e.target.value)}
    placeholder="City name"
    className="city-input"
  />
  <button onClick={getInfo} className="btn">Get Data</button>
</div>



{info && (
  <div className="result">
    <h3>{info.location.name}, {info.location.country}</h3>

    {info.current.condition.text.toLowerCase().includes("cloud") && (
      <img src="/cloud.jpeg" alt="Cloudy" className="weathericon" />
    )}
    {info.current.condition.text.toLowerCase().includes("sunny") && (
      <img src="/sunny.jpeg" alt="Sunny" className="weathericon" />
    )}
    {info.current.condition.text.toLowerCase().includes("snow") && (
      <img src="/snow.jpeg" alt="Snow" className="weathericon" />
    )}
    {info.current.condition.text.toLowerCase().includes("wind") && (
      <img src="/wind.jpeg" alt="Windy" className="weathericon" />
    )}

     {info.current.condition.text.toLowerCase().includes("clear") && (
      <img src="/clear.webp" alt="clear" className="weathericon" />
    )}

     {info.current.condition.text.toLowerCase().includes("overcast") && (
      <img src="/overcast.jpg" alt="overcast" className="weathericon" />
    )}

     {info.current.condition.text.toLowerCase().includes("snow") && (
      <img src="/snow.jpeg" alt="Snow" className="weathericon" />
    )}

     {info.current.condition.text.toLowerCase().includes("foggy") && (
      <img src="/foggy.jpeg" alt="Foggy" className="weathericon" />
    )}

     {info.current.condition.text.toLowerCase().includes("hazy") && (
      <img src="/hazy.jpeg" alt="Hazy" className="weathericon" />
    )}

    <p>Temp: {info.current.temp_c} °C</p>
    <p>Condition: {info.current.condition.text}</p>
    <p>Wind: {info.current.wind_kph} kph</p>
    <p>Humidity: {info.current.humidity}%</p>
  </div>
)}


    </div>
  );
}


export default App;