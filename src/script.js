import "./style.css";
import Chart from "chart.js/auto";

let tchart = false;
let flchart = false;


const city = document.getElementById("city");
const submit = document.getElementById("search");
const display = document.getElementById("display");
const ctx = document.getElementById("myChart");
const ctxfeelslike = document.getElementById("flChart");
const charts = document.getElementById("charts");

submit.addEventListener("click", function () {
  getCityWeather(city.value);
});

async function getCityWeather(city) {
  const request = new Request(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city.toLowerCase()}?key=L7UQ66N8CTMMWMVJA64W694VK`,
  );

  try {
    const response = await fetch(request);

    if (!response.ok) {
      throw new Error(response.status);
    }

    const data = await response.json();
    console.log(data);
    console.log(data.currentConditions.datetime);
    display.innerHTML = "";
    if(tchart){
        tchart.destroy();
    }
    if(flchart){
        flchart.destroy();
    }
    display.innerHTML += `
    <div>Weather at ${data.resolvedAddress}</div>
    <div>Recorded at ${data.currentConditions.datetime}, ${data.timezone} time zone</div>
    <div>Temperature of ${data.currentConditions.temp} F or ${(((data.currentConditions.temp - 32) * 5) / 9).toFixed(1)} C</div>
    <div>Feels like ${data.currentConditions.feelslike} F or ${(((data.currentConditions.feelslike - 32) * 5) / 9).toFixed(1)} C</div>
    <div>${data.currentConditions.conditions} conditions. ${data.description} </div>
    `;

    const dates = [];
    const next15temp = [];
    const next15tempmin = [];
    const next15tempmax = [];
    const next15feelslike = [];
    const next15feelslikemin = [];
    const next15feelslikemax = [];

    for (let i = 0; i < data.days.length; i++) {
      dates[i] = data.days[i].datetime;
      next15temp[i] = data.days[i].temp;
      next15tempmin[i] = data.days[i].tempmin;
      next15tempmax[i] = data.days[i].tempmax;
      next15feelslike[i] = data.days[i].feelslike;
      next15feelslikemax[i] = data.days[i].feelslikemax;
      next15feelslikemin[i] = data.days[i].feelslikemin;
    }

    tchart = new Chart(ctx, {
      type: "line", // Change this to 'line', 'pie', or 'doughnut'
      data: {
        labels: dates,
        datasets: [
          {
            label: "Average Temperature (F)",
            data: next15temp,
            backgroundColor: "rgba(75, 192, 192, 0.2)",
            borderColor: "rgba(75, 192, 192, 1)",
            borderWidth: 1,
          },
          {
            label: "Max Temperature (F)",
            data: next15tempmax,
            backgroundColor: "rgba(75, 192, 192, 0.2)",
            borderColor: "rgb(192, 165, 75)",
            borderWidth: 1,
          },
          {
            label: "Min Temperature (F)",
            data: next15tempmin,
            backgroundColor: "rgba(75, 192, 192, 0.2)",
            borderColor: "rgb(75, 147, 192)",
            borderWidth: 1,
          },
        ],
      },
      options: {
        scales: {
          y: { beginAtZero: false },
        },
      },
    });

    flchart = new Chart(ctxfeelslike, {
      type: "line", // Change this to 'line', 'pie', or 'doughnut'
      data: {
        labels: dates,
        datasets: [
          {
            label: "Average Feels Like Temperature (F)",
            data: next15feelslike,
            backgroundColor: "rgba(75, 192, 192, 0.2)",
            borderColor: "rgb(0, 255, 255)",
            borderWidth: 1,
          },
          {
            label: "Max Feels Like Temperature (F)",
            data: next15feelslikemax,
            backgroundColor: "rgba(75, 192, 192, 0.2)",
            borderColor: "rgb(114, 192, 75)",
            borderWidth: 1,
          },
          {
            label: "Min Feels Like Temperature (F)",
            data: next15feelslikemin,
            backgroundColor: "rgba(75, 192, 192, 0.2)",
            borderColor: "rgb(44, 19, 207)",
            borderWidth: 1,
          },
        ],
      },
      options: {
        scales: {
          y: { beginAtZero: false },
        },
      },
    });
  } catch (error) {
    console.log(error);
    alert(error + " city not found");
  }
}

function next15Days() {}
