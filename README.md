# 🌤️ Weather Application

A simple, responsive Weather Forecast Application built using **HTML, CSS, and JavaScript**. It allows users to search for a city and retrieve real-time weather information, including temperature, humidity, wind speed, and weather conditions.

## ✨ Features

- **City Search:** Search for weather information using a city name.
- **Real-Time Weather Data:** Fetch current weather information using the OpenWeatherMap API.
- **Temperature:** Display temperature in Celsius (°C).
- **Humidity:** Display the current humidity percentage.
- **Wind Speed:** Display wind speed in meters per second (m/s).
- **Weather Description:** Show a description of the current weather conditions.
- **Dynamic Weather Icons:** Display different weather icons based on the current weather conditions.
- **Input Validation:** Prevent empty searches and handle invalid city names.
- **Loading State:** Display a loading message and disable the search button while fetching data.
- **Responsive Design:** Adapt the layout to different screen sizes.

## 🛠️ Technologies Used

- **HTML5** – Provides the structure of the application.
- **CSS3** – Handles styling, layout, grid, flexbox, and responsive design.
- **JavaScript (ES6+)** – Handles user interactions, asynchronous requests, and DOM manipulation.
- **OpenWeatherMap API** – Provides geographical coordinates and real-time weather information.
- **Google Fonts** – Uses Inter, Plus Jakarta Sans, and Tiny5 Duo font families.

## 🌐 API Integration

This application uses two OpenWeatherMap API endpoints:

### 1. Geocoding API

Converts the user's city name into geographical coordinates (latitude and longitude).

```text
https://api.openweathermap.org/geo/1.0/direct
```

### 2. Current Weather API

Uses latitude and longitude to retrieve current weather information.

```text
https://api.openweathermap.org/data/2.5/weather
```

The application retrieves the following information:

- Temperature
- Humidity
- Wind speed
- Weather description
- Weather icon code
- City name and country

Temperature is retrieved in Celsius using the `units=metric` parameter.

## 📂 Project Structure

```text
Weather-Application/
│
├── index.html
├── style.css
├── app.js
├── README.md
│
├── images/
│   ├── clear-day.svg
│   ├── clear-night.svg
│   ├── partly-cloudy-day.svg
│   ├── partly-cloudy-night.svg
│   ├── overcast-clouds-day.svg
│   ├── overcast-clouds-night.svg
│   ├── few-rain-day.svg
│   ├── few-rain-night.svg
│   ├── overcast-day-rain.svg
│   ├── overcast-night-rain.svg
│   ├── thunderstorms-day.svg
│   ├── thunderstorms-night.svg
│   ├── overcast-day-snow.svg
│   ├── overcast-night-snow.svg
│   └── mist.svg
│
└── docs/
    └── logic.md
```

## 🚀 Getting Started

Follow these steps to run the application locally.

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the Project Directory

```bash
cd Weather-Application
```

### 3. Configure Your API Key

- Create an account at [OpenWeatherMap](https://openweathermap.org/).
- Generate an API key from your account.
- Open `app.js`.
- Replace the existing API key with your own API key.

```javascript
const APIKey = "YOUR_API_KEY";
```

**Important:** Do not expose your API key in a public repository. For a production application, store it securely on a backend server and make API requests through that server.

### 4. Run the Application

Open `index.html` in your browser.

Alternatively, use the **Live Server** extension in Visual Studio Code for a better development experience.

## ⚙️ How It Works

1. The user enters a city name in the search input field.
2. JavaScript listens for the form submission and prevents the default page refresh.
3. The application validates the input to ensure it is not empty.
4. The Geocoding API retrieves the latitude and longitude of the requested city.
5. The Current Weather API uses those coordinates to fetch weather information.
6. JavaScript updates the DOM with the retrieved weather data.
7. The weather icon changes dynamically according to the weather condition.
8. The application resets the search button and clears the input field after a successful request.

## 📱 Responsive Design

The application uses CSS Grid, Flexbox, and media queries to provide a responsive layout.

- **Desktop:** Weather details are displayed in three columns.
- **Tablet and Mobile:** Weather details switch to a single-column layout on smaller screens.
- **Small Screens:** Weather information padding is adjusted for better spacing.

## 🔮 Future Improvements

- Add a 5-day weather forecast.
- Display the user's local time and date.
- Add automatic location detection.
- Implement dark and light themes.
- Store recently searched cities.
