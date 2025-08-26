"use client";
import { useEffect, useState } from "react";

const Page = () => {
  const [city, setCity] = useState("");
  const [error, setError] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const apiKey = "4cfa0fbdf1686c23011b96868438f077";

  const getWeather = async (cityName) => {
    try {
      setError(null);
      setWeather(null);
      setLoading(true);
      let url = "";

      if (cityName) {
        url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;
      } else if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;
            const response = await fetch(
              `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`
            );
            const data = await response.json();
            if (data.cod === 200) {
              setWeather(data);
            } else {
              setError(data.message || "Could not fetch weather data.");
            }
            setLoading(false);
          },
          () => {
            setError("Unable to retrieve your location.");
            setLoading(false);
          }
        );
        return;
      } else {
        setError("Geolocation is not supported by this browser.");
        setLoading(false);
        return;
      }

      const response = await fetch(url);
      const data = await response.json();
      if (data.cod === 200) {
        setWeather(data);
      } else {
        setError(data.message || "Could not fetch weather data.");
      }
    } catch (error) {
      setError("Error fetching weather data.");
      console.error("Error fetching weather data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getWeather();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.15)",
          backdropFilter: "blur(12px)",
          borderRadius: "20px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
          padding: "40px 32px",
          minWidth: "340px",
          maxWidth: "90vw",
          textAlign: "center",
          color: "#fff",
        }}
      >
        <h1
          style={{
            marginBottom: "24px",
            fontWeight: 700,
            fontSize: "2rem",
            letterSpacing: "1px",
          }}
        >
          🌤 Weather App
        </h1>

        {error && (
          <p style={{ color: "#ff6b6b", marginBottom: "16px" }}>{error}</p>
        )}

        <div style={{ display: "flex", marginBottom: "16px" }}>
          <input
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getWeather(city);
              }
            }}
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: "8px 0 0 8px",
              border: "none",
              outline: "none",
              fontSize: "1rem",
            }}
          />
          <button
            onClick={() => getWeather(city)}
            style={{
              padding: "12px 20px",
              borderRadius: "0 8px 8px 0",
              border: "none",
              background: "#6c63ff",
              color: "#fff",
              fontWeight: 600,
              fontSize: "1rem",
              cursor: "pointer",
              transition: "background 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "#4f3c8d")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "#6c63ff")
            }
          >
            Search
          </button>
        </div>

        {loading && <p style={{ color: "#eee" }}>Fetching weather...</p>}

        {weather && (
          <div
            style={{
              marginTop: "24px",
              padding: "24px 16px",
              borderRadius: "16px",
              background: "rgba(255, 255, 255, 0.2)",
              boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              color: "#fff",
            }}
          >
            <h2 style={{ fontWeight: 600, fontSize: "1.4rem", marginBottom: 8 }}>
              {weather.name}, {weather.sys?.country}
            </h2>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {weather.weather && weather.weather[0] && (
                <img
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt={weather.weather[0].description}
                  style={{ width: 72, height: 72 }}
                />
              )}
              <span
                style={{
                  fontSize: "2.8rem",
                  fontWeight: 700,
                  color: "#ffeb3b",
                  textShadow: "0 2px 6px rgba(0,0,0,0.4)",
                }}
              >
                {Math.round(weather.main?.temp)}°C
              </span>
            </div>
            <p style={{ marginTop: 8, fontSize: "1.2rem" }}>
              {weather.weather && weather.weather[0]?.description}
            </p>
            <div style={{ marginTop: 16, fontSize: "1rem" }}>
              <span>💧 {weather.main?.humidity}%</span> |{" "}
              <span>🌬 {weather.wind?.speed} m/s</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
