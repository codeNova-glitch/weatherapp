async function getWeather() {

    const city = document.getElementById("city").value;

    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            `http://localhost:5000/api/weather/${city}`,
            {
                method: "GET",

                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await response.json();

        document.getElementById("weatherResult").innerHTML = `
            <h2>${data.city}</h2>
            <p>Temperature: ${data.temperature} °C</p>
            <p>Humidity: ${data.humidity}%</p>
            <p>Weather: ${data.weather}</p>
        `;

    } catch (error) {

        console.log(error);
    }
}