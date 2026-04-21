let weatherChart;
const apiKey = "4a7370a36904298452b21d70b5dcb7e1"; 

async function getWeather(city) {

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            document.getElementById("currentWeather").innerHTML = data.message;
            return;
        }

        document.getElementById("currentWeather").innerHTML = `
            <h3>${data.name}, ${data.sys.country}</h3>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Feels Like: ${data.main.feels_like} °C</p>
            <p>Humidity: ${data.main.humidity} %</p>
            <p>Pressure: ${data.main.pressure} hPa</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
            <p>Weather: ${data.weather[0].description}</p>
        `;

    } catch (error) {
        document.getElementById("currentWeather").innerHTML = "Something went wrong.";
    }
}

async function getForecastGraph(city) {

    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != "200") {
            document.getElementById("currentWeather").innerHTML = data.message;
            return;
        }

        const labels = [];
        const temperatures = [];
        const humidities = [];

        for (let i = 0; i < 8; i++) {
            const item = data.list[i];
            const hour = new Date(item.dt * 1000).getHours() + ":00";

            labels.push(hour);
            temperatures.push(item.main.temp);
            humidities.push(item.main.humidity);
        }

        const ctx = document.getElementById("weatherChart").getContext("2d");

        if (weatherChart) {
            weatherChart.destroy();
        }

      weatherChart = new Chart(ctx, {
    type: "line",
    data: {
        labels: labels,
        datasets: [
            {
                label: "Temperature (°C)",
                data: temperatures,
                borderWidth: 2,
                tension: 0.3
            },
            {
                label: "Humidity (%)",
                data: humidities,
                borderWidth: 2,
                tension: 0.3
            }
        ]
    },
    options: {
        responsive: true,
        plugins: {
            title: {
                display: true,
                text: "Hourly Weather Forecast"
            }
        },
        scales: {
            x: {
                title: {
                    display: true,
                    text: "Time (hrs)"
                }
            },
            y: {
                title: {
                    display: true,
                    text: "Temperature (°C) / Humidity (%)"
                }
            }
        }
    }
});


    } catch (error) {
        document.getElementById("currentWeather").innerHTML = "Something went wrong.";
    }
}


document.getElementById("btn").addEventListener("click", function () {

    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    getWeather(city);       
    getForecastGraph(city);  
});
