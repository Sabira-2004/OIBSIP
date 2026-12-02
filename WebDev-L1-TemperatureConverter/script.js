
const temperatureInput = document.getElementById("temperature");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const resetBtn = document.getElementById("resetBtn");
const result = document.getElementById("result");

// Convert temperature into Celsius
function toCelsius(value, unit) {
    if (unit === "Celsius") {
        return value;
    }

    if (unit === "Fahrenheit") {
        return (value - 32) * 5 / 9;
    }

    return value - 273.15;
}

// Convert Celsius into selected unit
function fromCelsius(value, unit) {
    if (unit === "Celsius") {
        return value;
    }

    if (unit === "Fahrenheit") {
        return (value * 9 / 5) + 32;
    }

    return value + 273.15;
}

// Convert button
convertBtn.addEventListener("click", function () {

    const inputValue = temperatureInput.value.trim();
    const value = Number(inputValue);

    if (inputValue === "" || !Number.isFinite(value)) {
        result.textContent = "Please enter a valid temperature.";
        return;
    }

    const sourceUnit = fromUnit.value;
    const targetUnit = toUnit.value;

    const celsiusValue = toCelsius(value, sourceUnit);

    // Absolute zero validation
    if (celsiusValue < -273.15) {
        result.textContent =
            "Invalid temperature! Below absolute zero is not allowed.";
        return;
    }

    const convertedValue = fromCelsius(celsiusValue, targetUnit);

    result.textContent =
        `${value}° ${sourceUnit} = ${convertedValue.toFixed(2)}° ${targetUnit}`;
});

// Reset button
resetBtn.addEventListener("click", function () {

    temperatureInput.value = "";
    fromUnit.value = "Celsius";
    toUnit.value = "Fahrenheit";

    result.textContent = "Your result will appear here";
});
