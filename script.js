
// Get HTML elements
const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const message = document.getElementById("message");

const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feelsLike");
const precipitation = document.getElementById("precipitation");
const updated = document.getElementById("updated");

const searchButton = document.getElementById("searchButton");


// Weather conditions and icons
function getWeatherInfo(code, isDay) {

    if (code === 0) {
        return {
            text: "Clear Sky",
            icon: isDay ? "☀️" : "🌙"
        };
    }

    if (code === 1 || code === 2) {
        return {
            text: "Partly Cloudy",
            icon: isDay ? "🌤️" : "☁️"
        };
    }

    if (code === 3) {
        return {
            text: "Overcast",
            icon: "☁️"
        };
    }

    if ([45, 48].includes(code)) {
        return {
            text: "Foggy",
            icon: "🌫️"
        };
    }

    if ([51, 53, 55, 56, 57].includes(code)) {
        return {
            text: "Drizzle",
            icon: "🌦️"
        };
    }

    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return {
            text: "Rainy",
            icon: "🌧️"
        };
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return {
            text: "Snowy",
            icon: "❄️"
        };
    }

    if ([95, 96, 99].includes(code)) {
        return {
            text: "Thunderstorm",
            icon: "⛈️"
        };
    }

    return {
        text: "Unknown Weather",
        icon: "🌍"
    };
}


// Search city and fetch weather
async function getWeather(city) {

    try {

        message.textContent = "Searching weather...";
        searchButton.disabled = true;

        // Step 1: Find city coordinates
        const geoURL =
            "https://geocoding-api.open-meteo.com/v1/search?name=" +
            encodeURIComponent(city) +
            "&count=1&language=en&format=json";

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to search for city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Try another city.");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Step 2: Get weather information
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to get weather information.");
        }

        const weatherData = await weatherResponse.json();

        // Step 3: Get current weather values
        const current = weatherData.current;

        const weather = getWeatherInfo(
            current.weather_code,
            current.is_day
        );

        // Step 4: Display city name
        cityName.textContent =
            location.name +
            (location.admin1 ? ", " + location.admin1 : "") +
            (location.country ? ", " + location.country : "");

        // Step 5: Display weather
        weatherIcon.textContent = weather.icon;

        temperature.textContent =
            current.temperature_2m + "°C";

        description.textContent = weather.text;

        // Step 6: Display weather details
        humidity.textContent =
            current.relative_humidity_2m + "%";

        wind.textContent =
            current.wind_speed_10m + " km/h";

        feelsLike.textContent =
            current.apparent_temperature + "°C";

        precipitation.textContent =
            current.precipitation + " mm";

        updated.textContent =
            "Weather time: " + current.time;

        message.textContent = "";

    }

    catch (error) {

        message.textContent = error.message;

    }

    finally {

        searchButton.disabled = false;

    }

}


// Handle search form
searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name.";
        return;
    }

    getWeather(city);

});
