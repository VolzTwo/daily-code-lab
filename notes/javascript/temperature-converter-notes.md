
# JavaScript Notes: Temperature Converter

## Overview

These notes document JavaScript concepts used while building the Temperature Converter project.

## 1. Variables

Variables store data that can be used throughout a program.

JavaScript provides `const`, `let`, and `var`.

```javascript
const temperatureInput = document.getElementById("temperature");
let celsius;
```

- `const`: Used when the variable will not be reassigned.
- `let`: Used when the variable may be reassigned.
- `var`: Older variable declaration method.

## 2. DOM Manipulation

The Document Object Model (DOM) allows JavaScript to interact with HTML elements.

Example:

```javascript
const convertButton = document.getElementById("convert");
const resultDisplay = document.getElementById("result");
```

`getElementById()` selects an HTML element using its ID.

## 3. Functions

Functions are reusable blocks of code that perform specific tasks.

Example:

```javascript
function convertTemperature(value, from, to) {
  // Conversion logic
}
```

- `value`: Temperature input.
- `from`: Original temperature unit.
- `to`: Target temperature unit.

## 4. Conditional Statements

Conditional statements execute different code depending on a condition.

Example:

```javascript
if (from === "C") {
  // Convert Celsius
} else if (from === "F") {
  // Convert Fahrenheit
}
```

Common conditional operators:

- `===` : Strict equality.
- `!==` : Strict inequality.
- `>` : Greater than.
- `<` : Less than.

## 5. Temperature Conversion Logic

The Temperature Converter uses mathematical formulas to convert temperature units.

Celsius to Fahrenheit:

```javascript
fahrenheit = (celsius * 9 / 5) + 32;
```

Celsius to Kelvin:

```javascript
kelvin = celsius + 273.15;
```

Fahrenheit to Celsius:

```javascript
celsius = (fahrenheit - 32) * 5 / 9;
```

## 6. Input Validation

Input validation helps prevent invalid data from being processed.

Examples of validation cases:

- Empty input.
- Non-numeric input.
- Unsupported temperature values.

A program should check user input before performing calculations.

## 7. Lessons Learned

Through this project, I practiced:

- Declaring variables.
- Selecting HTML elements using JavaScript.
- Creating reusable functions.
- Using conditional statements.
- Applying mathematical formulas.
- Understanding input validation.

## Related Project

[Temperature Converter](../../tools/javascript/temperature-converter/Index.html)
