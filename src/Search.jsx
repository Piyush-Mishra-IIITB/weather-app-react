import { useState } from "react";
import TextField from "@mui/material/TextField";
import { Card, CardContent, Typography, Button } from "@mui/material";

function Search() {

  const api_url = "https://api.openweathermap.org/data/2.5/weather";
  const api_key = "0136ddb64c2643224984f3d4873aabb7";

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = async (city) => {

    const res = await fetch(
      `${api_url}?q=${city}&appid=${api_key}&units=metric`
    );

    const data = await res.json();

    // If city invalid → do nothing
    if (data.cod !== 200) {
      setWeather(null);
      return;
    }

    setWeather(data);
  };

  const submit = (e) => {
    e.preventDefault();
    getWeather(city);
    setCity("");
  };

  return (
    <div style={{ textAlign: "center" }}>

      <form onSubmit={submit}>
        <h3>Search for Weather:</h3>
        <TextField
          label="City Name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <br /><br />

        <Button type="submit" variant="contained">
          Search
        </Button>
      </form>

      {/* SHOW CARD ONLY IF WEATHER EXISTS */}
      {weather && (
        <Card sx={{ maxWidth: 300, margin: "20px auto" }}>
          <CardContent>

            <Typography variant="h5">
              {weather.name}
            </Typography>

            <Typography variant="h6">
              {weather.main.temp} °C
            </Typography>

            <Typography>
              Humidity: {weather.main.humidity}%
            </Typography>

            <Typography>
              {weather.weather[0].description}
            </Typography>

          </CardContent>
        </Card>
      )}

    </div>
  );
}

export default Search;
