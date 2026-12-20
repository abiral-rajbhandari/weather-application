const APIKey = "dc909f10a1d190a70219be535af9ee72";
const form = document.querySelector("#search-container");

// When user types city name and submits the form
form.addEventListener("submit", async (event) => {
  event.preventDefault(); // prevent default form submit and page refresh

  // We grab city input value when user submits not before because it would grab city input value before user types anything and city input we sent to make api request would be an empty string
  const city = document.querySelector("#city-input").value.trim(); // grab the user's city input value

  // Input validation: check if the user submitted an empty input field on submit
  if (!city) {
    alert("Please enter a city name.");
    return; // exit the function execution
  }

  // Create a loader when user clicks submit button before fetch; because  await fetch() holds execution of the other program of the function
  const submitButton = document.querySelector("#search-button");
  submitButton.textContent = "Getting data...";
  submitButton.disabled = true;

  try {
    // Fetch lat, lon using city
    const response = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${city}&appid=${APIKey}`,
    );

    // Check whether the API request was successful
    // response is a object returned by the api that has ok property that will be true or false
    // if api respond with 404, fetch usually considers req was completed and then catch block never executes. So we need to check if response was success or not, if not then only catch block executes
    if (!response.ok) {
      throw new Error("Geocoding API request failed.");
    }
    const data = await response.json();

    // if user types "sdvdbvjdv" the api req is made, but there is no such city then the api will respond with an empty array [] i.e data.length === 0    
    // This checks whether OpenWeatherMap's Geocoding API could find the requested location.
    if(data.length === 0){
        alert("City not found. Please enter a valid city name.")
        document.querySelector("#city-input").value = "";
        return;
    }

    // extract lattitude and longitude from the data
    const {lat, lon} = data[0];

    // call this function to fetch weatherdetails; pass the extracted data
    // this await stops execution of this function until getWeatherDetails finishes and resolves the promise
    await getWeatherDetails(lat, lon);

    // clear the input field after the successfull fetch request
    document.querySelector("#city-input").value = "";
  } catch (error) {
    console.error("Something went wrong:" + error);
  } finally {
    // finally is primarily used for cleanup tasks that must happen whether an action succeeds or fails
    submitButton.textContent = "Get Weather";
    submitButton.disabled = false;
  }
});

// function to fetch weatherDetails
async function getWeatherDetails(lat, lon) {
  // fetch weather details using extracted lat and lon data
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${APIKey}`,
  );

  if (!response.ok) {
  throw new Error("Weather request failed.");
}

  const data = await response.json();

  // grab html elements and update the value
  document.querySelector("#humidity-value").textContent = `${data.main.humidity} %`;
  document.querySelector("#description-value").textContent = data.weather[0].description;
  document.querySelector("#wind-speed-value").textContent = `${data.wind.speed} m/s`;
  document.querySelector("#temperature").textContent = `${data.main.temp}\u00B0C`;
  document.querySelector("#city-name").textContent = `${data.name}, ${data.sys.country}`;

//   get iconCode from the data
  const iconCode = data.weather[0].icon // "01d"
//   const iconURL = `https://openweathermap.org/img/wn/${iconCode}@2x.png`

// create a javascript object of image path as a value and iconCode as their keys
const weatherImages = {
    "01d": "images/clear-day.svg",
    "01n": "images/clear-night.svg",
    "02d": "images/partly-cloudy-day.svg",
    "02n": "images/partly-cloudy-night.svg",
    "03d": "images/partly-cloudy-day.svg",
    "03n": "images/partly-cloudy-night.svg",
    "04d": "images/overcast-clouds-day.svg",
    "04n": "images/overcast-clouds-night.svg",
    "09d": "images/few-rain-day.svg",
    "09n": "images/few-rain-night.svg",
    "10d": "images/overcast-day-rain.svg",
    "10n": "images/overcast-night-rain.svg",
    "11d": "images/thunderstorms-day.svg",
    "11n": "images/thunderstorms-night.svg",
    "13d": "images/overcast-day-snow.svg",
    "13n": "images/overcast-night-snow.svg",
    "50d": "images/mist.svg",
    "50n": "images/mist.svg"
  };

  // grab img element and update src attribute with the path
  document.querySelector("#weather-icon").src = weatherImages[iconCode] || "images/not-available.svg";
}
