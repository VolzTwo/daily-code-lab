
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
  const input = temperatureInput.value.trim();
  const value = Number(input);
  const from = fromSelect.value;
  const to = toSelect.value;

  // Validate empty input
  if (input === "") {
    resultDisplay.textContent = "Enter a temperature!";
    return;
  }

  // Validate numeric input
  if (!Number.isFinite(value)) {
    resultDisplay.textContent = "Please enter a valid number!";
    return;
  }

  // Validate absolute zero
  const celsius = from === "C"
    ? value
    : from === "F"
      ? (value - 32) * 5 / 9
      : value - 273.15;

  if (celsius < -273.15) {
    resultDisplay.textContent = "Temperature cannot be below absolute zero!";
    return;
  }

  const result = convertTemperature(value, from, to);

  resultDisplay.textContent = `${result.toFixed(2)} °${to}`;
});
