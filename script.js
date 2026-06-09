const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        weatherResult.innerHTML =
        "<p>Please enter a city name.</p>";
        return;
    }

    try {

        weatherResult.innerHTML = "<p>Loading...</p>";

        // Get city coordinates
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results) {
            throw new Error("City not found");
        }

        const lat = geoData.results[0].latitude;
        const lon = geoData.results[0].longitude;
        const cityName = geoData.results[0].name;

        // Get weather
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
        );

        const weatherData = await weatherResponse.json();

        weatherResult.innerHTML = `
            <div class="weather-card">
                <h2>${cityName}</h2>

                <p>🌡 Temperature:
                ${weatherData.current.temperature_2m} °C</p>

                <p>💧 Humidity:
                ${weatherData.current.relative_humidity_2m}%</p>

                <p>🌬 Wind Speed:
                ${weatherData.current.wind_speed_10m} km/h</p>
            </div>
        `;

    } catch (error) {

        weatherResult.innerHTML =
        `<p style="color:red;">${error.message}</p>`;
    }
}