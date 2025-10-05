let weatherChart; // global variable to reuse

function createChart(labels, temps) {
  const ctx = document.getElementById('weatherChart').getContext('2d');

  // If a chart already exists, destroy it before creating a new one
  if (weatherChart) {
    weatherChart.destroy();
  }

  weatherChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Temperature (°C)',
        data: temps,
        borderColor: 'blue',
        backgroundColor: 'lightblue',
        fill: true
      }]
    },
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: 'Temperature Trend'
        }
      }
    }
  });
}
function updateCityWeather(city) {
  const apiKey = "8f20a95fab519d8fd76b9d22a70f8bef";
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      // Get next 5 readings (every 3 hours → adjust as you like)
      const labels = data.list.slice(0, 5).map(item =>
        new Date(item.dt_txt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
      const temps = data.list.slice(0, 5).map(item => item.main.temp);

      // Update the chart with live data
      createChart(labels, temps);
    })
    .catch(error => console.error("Error fetching weather data:", error));
}

document.getElementById('getWeather').addEventListener('click', getWeather);

async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  if (!city) {
    document.getElementById('weatherResult').innerText = 'Please enter a city name.';
    return;
  }

  const apiKey = '8f20a95fab519d8fd76b9d22a70f8bef'; // <-- replace with your real API key (keep quotes)
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  document.getElementById('weatherResult').innerText = 'Loading...';

  try {
    const response = await fetch(url);
    if (!response.ok) {
      // handles 4xx/5xx responses
      const err = await response.json().catch(()=>({ message: response.statusText }));
      document.getElementById('weatherResult').innerText = `Error: ${err.message || response.statusText}`;
      return;
    }

    const data = await response.json();

    const temp = data.main.temp;
    const humidity = data.main.humidity;
    const condition = data.weather[0].main;

    let riskLevel = calculateRisk(temp, humidity, condition);

    document.getElementById('weatherResult').innerHTML = `
      <p><strong>City:</strong> ${data.name}</p>
      <p><strong>Temperature:</strong> ${temp}°C</p>
      <p><strong>Humidity:</strong> ${humidity}%</p>
      <p><strong>Condition:</strong> ${condition}</p>
      <p><strong>Risk Level:</strong> ${riskLevel}</p>
    `;
  } catch (error) {
    console.error(error);
    document.getElementById('weatherResult').innerText = 'Network error — check console for details.';
  }
}

function calculateRisk(temp, humidity, condition) {
  if (temp > 40) return '🔥 High Heat Risk';
  if (temp < 5) return '❄️ Cold Risk';
  if (humidity > 85 && /rain/i.test(condition)) return '🌧️ Flood Risk';
  if (/thunderstorm/i.test(condition)) return '⚡ Storm Risk';
  return '✅ Low Risk';
}

const ctx = document.getElementById('weatherChart').getContext('2d');
const myChart = new Chart(ctx, {
  type: 'line', // can be 'bar', 'pie', 'doughnut', etc.
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [{
      label: 'Temperature (°C)',
      data: [29, 31, 30, 28, 27],
      borderColor: 'blue',
      backgroundColor: 'lightblue',
      fill: true,
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: true },
      title: { display: true, text: '5-Day Temperature Trend' }
    }
  }
});








  


 

  
 
