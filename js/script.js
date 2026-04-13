const weatherForm = document.querySelector('.weatherForm');
const cityInput = document.querySelector('.cityInput');
const weatherInfo = document.querySelector('.weatherInfo');
const apiKey = "e497027aa3efb28b400279c4fd6fb64b";

weatherForm.addEventListener("submit", async event => {
    event.preventDefault();

    const city = cityInput.value;

    if(city){
        try {
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        } 
        
        catch (error) {
            console.error(error);
            displayError(error);
        }
    }
    else{
        displayError("Please enter a city name.");
    }
});

async function getWeatherData(city) {
    const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    const response = await fetch (apiurl);

    console.log(response);

    if(!response.ok){
        throw new Error("Could not fetch weather data. Please check the city name and try again.");
    }

    return await response.json();
}

function displayWeatherInfo(data){
    const {name: city, 
           main: {temp, humidity}, 
           weather: [{description, id}]} = data;

    weatherInfo.textContent = "";
    weatherInfo.style.display = "flex";

    const cityDisplay = document.createElement("h1");
    const temperatureDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descriptionDisplay = document.createElement("p");
    const weatherEmoji = document.createElement("p");

    cityDisplay.textContent = city;
    temperatureDisplay.textContent = `${(temp - 273.15).toFixed(2)}°C`;
    humidityDisplay.textContent = `${(humidity).toFixed(2)}%`;
    descriptionDisplay.textContent = description;
    weatherEmoji.textContent = getWeatherEmoji(id);

    cityDisplay.classList.add("cityDisplay");
    temperatureDisplay.classList.add("temperatureDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descriptionDisplay.classList.add("descriptionDisplay");
    weatherEmoji.classList.add("weatherEmoji");

    weatherInfo.appendChild(cityDisplay);
    weatherInfo.appendChild(temperatureDisplay);
    weatherInfo.appendChild(humidityDisplay);
    weatherInfo.appendChild(descriptionDisplay);
    weatherInfo.appendChild(weatherEmoji);
}

function getWeatherEmoji(weatherId) {
    if (weatherId >= 200 && weatherId < 300) {
        return "⛈️";
    }
    if (weatherId >= 300 && weatherId < 400) {
        return "🌦️";
    }
    if (weatherId >= 500 && weatherId < 600) {
        return "🌧️";
    }
    if (weatherId >= 600 && weatherId < 700) {
        return "❄️";
    }
    if (weatherId >= 700 && weatherId < 800) {
        return "🌫️";
    }
    if (weatherId === 800) {
        return "☀️";
    }
    if (weatherId > 800) {
        return "☁️";
    }
    return "🌈";
}

function displayError(message) {
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");

    weatherInfo.textContent = "";
    weatherInfo.style.display = "flex";
    weatherInfo.appendChild(errorDisplay);
}