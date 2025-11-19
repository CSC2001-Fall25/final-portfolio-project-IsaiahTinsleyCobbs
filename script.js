
function loadQuote() {
    fetch("https://api.adviceslip.com/advice")
        .then(response => response.json())
        .then(data => {
            document.getElementById("quote").textContent = data.slip.advice;
        })
        .catch(error => {
            document.getElementById("quote").textContent = "Could not load advice.";
        });
}

// Load a quote when page loads
loadQuote();


// --------------------------
// RANDOM NUMBER GENERATOR
// --------------------------
function generateRandomNumber() {
    let min = parseInt(document.getElementById("minValue").value);
    let max = parseInt(document.getElementById("maxValue").value);

    if (isNaN(min) || isNaN(max) || min > max) {
        document.getElementById("randomResult").textContent = "Please enter valid numbers.";
        return;
    }

    let randomNum = Math.floor(Math.random() * (max - min + 1)) + min;

    document.getElementById("randomResult").textContent = "Random Number: " + randomNum;
}


function getWeather() {
    let city = document.getElementById("cityInput").value;

    if (city.trim() === "") {
        document.getElementById("weatherResult").textContent = "Enter a city name.";
        return;
    }

    // Step 1: Convert city → coordinates using Open-Meteo Geocoding API
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
        .then(res => res.json())
        .then(data => {
            if (!data.results || data.results.length === 0) {
                document.getElementById("weatherResult").textContent = "City not found.";
                return;
            }

            let lat = data.results[0].latitude;
            let lon = data.results[0].longitude;

            // Step 2: Get weather for coordinates
            return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
        })
        .then(res => res.json())
        .then(weather => {
            if (!weather || !weather.current_weather) {
                document.getElementById("weatherResult").textContent = "Weather unavailable.";
                return;
            }

            let temp = weather.current_weather.temperature;
            let wind = weather.current_weather.windspeed;

            document.getElementById("weatherResult").textContent =
                `Temperature: ${temp}°C | Wind: ${wind} km/h`;
        })
        .catch(() => {
            document.getElementById("weatherResult").textContent = "Error loading weather.";
        });
}



