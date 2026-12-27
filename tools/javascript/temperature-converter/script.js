
const temperatureInput = document.getElementById("temperature");
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const convertButton = document.getElementById("convert");
const resultDisplay = document.getElementById("result");

function convertTemperature(value, from, to) {
  let celsius;

  // Convert input to Celsius
  if (from === "C") {
    celsius = value;
  } else if (from === "F") {
    celsius = (value - 32) * 5 / 9;
  } else {
    celsius = value - 273.15;
  }

  // Convert Celsius to target unit
  if (to === "C") {
    return celsius;
  } else if (to === "F") {
    return (celsius * 9 / 5) + 32;
  } else {
    return celsius + 273.15;
  }
}

convertButton.addEventListener("click", function () {
  const value = Number(temperatureInput.value);
  const from = fromSelect.value;
  const to = toSelect.value;

  if (temperatureInput.value === "") {
    resultDisplay.textContent = "Enter a temperature!";
    return;
  }

  const result = convertTemperature(value, from, to);

  resultDisplay.textContent =
    `${result.toFixed(2)} °${to}`;
});
