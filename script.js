const apiKey = "ae1c89e57759a8691e32e57a7aa1cd6d";

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")){
    themeBtn.innerText = "☀";
  }
  else{
    themeBtn.innerText = "🌙";
  }

});

async function getWeather(cityName = null){

  const city =
  cityName || document.getElementById("cityInput").value;

  if(city === ""){
    alert("Enter city name");
    return;
  }

  const weatherURL =
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  const forecastURL =
  `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;

  try{

    const weatherResponse =
    await fetch(weatherURL);

    const weatherData =
    await weatherResponse.json();

    if(weatherData.cod === "404"){
      alert("City not found");
      return;
    }

    document.getElementById("cityName").innerText =
    weatherData.name;

    document.getElementById("temperature").innerText =
    Math.round(weatherData.main.temp) + "°C";

    document.getElementById("description").innerText =
    weatherData.weather[0].description;

    document.getElementById("humidity").innerText =
    weatherData.main.humidity + "%";

    document.getElementById("wind").innerText =
    weatherData.wind.speed + " km/h";

    document.getElementById("feelsLike").innerText =
    Math.round(weatherData.main.feels_like) + "°C";

    document.getElementById("visibility").innerText =
    (weatherData.visibility / 1000).toFixed(1) + " km";

    const icon =
    weatherData.weather[0].icon;

    document.getElementById("weatherIcon").src =
    `https://openweathermap.org/img/wn/${icon}@4x.png`;

    getForecast(city);

  }

  catch(error){

    alert("Error fetching weather");

  }

}

async function getForecast(city){

  const forecastURL =
  `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;

  const response =
  await fetch(forecastURL);

  const data =
  await response.json();

  const forecastContainer =
  document.getElementById("forecastContainer");

  forecastContainer.innerHTML = "";

  const dailyData =
  data.list.filter(item =>
  item.dt_txt.includes("12:00:00"));

  dailyData.forEach(day=>{

    const date =
    new Date(day.dt_txt);

    const div =
    document.createElement("div");

    div.classList.add("forecast-card");

    div.innerHTML = `

      <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">

      <div class="forecast-info">

        <h3>${date.toDateString()}</h3>

        <p>${day.weather[0].description}</p>

      </div>

      <div class="temp">

        ${Math.round(day.main.temp)}°C

      </div>

    `;

    forecastContainer.appendChild(div);

  });

}

function getLocationWeather(){

  navigator.geolocation.getCurrentPosition(async(position)=>{

    const lat =
    position.coords.latitude;

    const lon =
    position.coords.longitude;

    const geoURL =
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

    const response =
    await fetch(geoURL);

    const data =
    await response.json();

    getWeather(data.name);

  });

}

getWeather("Kharagpur");