

const API_URL = "https://3h1m9t2mwe.execute-api.us-east-1.amazonaws.com/weather/weatherdata";


// HTML Elements
const locationInput = document.getElementById("locationInput");
const weatherButton = document.getElementById("weatherButton");

const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");
const weatherSection = document.getElementById("weatherSection");


// Additional information elements
const conditionElement = document.createElement("p");
conditionElement.id = "weatherCondition";

const updatedElement = document.createElement("small");
updatedElement.id = "lastUpdated";

document.getElementById("countryName")
    .insertAdjacentElement("afterend", conditionElement);

conditionElement.insertAdjacentElement(
    "afterend",
    updatedElement
);


// Initial Settings
loading.style.display = "none";
errorMessage.style.display = "none";
weatherSection.style.display = "none";


// DISPLAY VALUE

function displayValue(value) {

    if (value === null || value === undefined || value === "") {
        return "--";
    }

    return value;
}


// DISPLAY WEATHER DATA

function displayWeather(data) {

    const location = data.location;
    const weather = data.weather;

    // Location
    document.getElementById("cityName").textContent =
        displayValue(location.city);

    document.getElementById("countryName").textContent =
        displayValue(location.country);


    // Main Weather
    document.getElementById("temperature").textContent =
        displayValue(weather.temperature);

    document.getElementById("feelsLike").textContent =
        displayValue(weather.feels_like);


    // Weather Cards
    document.getElementById("humidity").textContent =
        displayValue(weather.humidity);

    document.getElementById("rain").textContent =
        displayValue(weather.rain);

    document.getElementById("snowfall").textContent = "--";

    document.getElementById("pressure").textContent =
        displayValue(weather.pressure);

    document.getElementById("cloudTotal").textContent =
        displayValue(weather.cloud_cover);

    document.getElementById("visibility").textContent =
        displayValue(weather.visibility);


    // Wind Information
    document.getElementById("windSpeed10").textContent =
        displayValue(weather.wind_speed_10m);

    document.getElementById("windDirection10").textContent =
        displayValue(weather.wind_direction_10m);


    // Additional Information
    conditionElement.textContent =
        data.condition || "";

    updatedElement.textContent =
        data.last_updated
            ? "Last updated: " + data.last_updated
            : "";


    // Show Weather Section
    weatherSection.style.display = "block";
}



// FETCH WEATHER DATA
async function getWeather() {

    const city = locationInput.value.trim();

    if (!city) {
        showError("Please enter a city name.");
        locationInput.focus();
        return;
    }

    loading.style.display = "block";
    errorMessage.style.display = "none";

    weatherButton.disabled = true;
    weatherButton.textContent = "Loading...";

    try {

        // Create request URL
        const requestURL =
            `${API_URL}?location=${encodeURIComponent(city)}`;

        // Fetch data from API Gateway
        const response = await fetch(requestURL, {
            method: "GET",
            headers: {
                "Accept": "application/json"
            }
        });

        // Read JSON response
        const data = await response.json();

        // Check errors
        if (!response.ok || data.error) {
            throw new Error(
                data.error || "Unable to fetch weather data."
            );
        }

        // Validate response
        if (!data.location || !data.weather) {
            throw new Error("Invalid weather data received.");
        }

        // Display weather
        displayWeather(data);

    }

    catch (error) {

        console.error("Weather Error:", error);

        showError(error.message);

    }

    finally {

        loading.style.display = "none";

        weatherButton.disabled = false;
        weatherButton.textContent = "🔍 Get Weather";
    }
}


// ERROR MESSAGE

function showError(message) {

    errorMessage.textContent = message;
    errorMessage.style.display = "block";

}



// BUTTON EVENT
weatherButton.addEventListener("click", getWeather);



// ENTER KEY EVENT
locationInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        getWeather();
    }

});

