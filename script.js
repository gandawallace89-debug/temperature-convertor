const textBox = document.getElementById("textbox");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");

let temperature;

function convertTemperature() {
    temperature = parseFloat(textBox.value);

    if (toFahrenheit.checked) {
        temperature = (temperature * 9/5) + 32;
        result.textContent = temperature.toFixed(2) + " °F";
    } else if (toCelsius.checked) {
        temperature = (temperature - 32) * 5/9;
        result.textContent = temperature.toFixed(2) + " °C";
    }
    else{
        result.textContent = "Please select a conversion option!🫩";
    }
}


