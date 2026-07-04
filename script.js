const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let isSecondNumber = false;

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;

        // ==========================
        // Number Buttons
        // ==========================
        if (button.classList.contains("number")) {

            if (!isSecondNumber) {

                // Prevent multiple decimal points
                if (value === "." && firstNumber.includes(".")) return;

                // Start with 0.
                if (value === "." && firstNumber === "") {
                    firstNumber = "0.";
                } else {
                    firstNumber += value;
                }

                display.value = firstNumber;

            } else {

                // Prevent multiple decimal points
                if (value === "." && secondNumber.includes(".")) return;

                // Start with 0.
                if (value === "." && secondNumber === "") {
                    secondNumber = "0.";
                } else {
                    secondNumber += value;
                }

                display.value = firstNumber + operator + secondNumber;
            }

            return;
        }

        // ==========================
        // Operator Buttons
        // ==========================
        if (button.classList.contains("operator")) {

            if (firstNumber === "") return;

            // Change operator if second number hasn't been entered
            if (operator !== "" && secondNumber === "") {
                operator = value;
                display.value = firstNumber + operator;
                return;
            }

            // If an expression is complete, calculate it first
            if (operator !== "" && secondNumber !== "") {

                const num1 = parseFloat(firstNumber);
                const num2 = parseFloat(secondNumber);

                let result;

                switch (operator) {
                    case "+":
                        result = num1 + num2;
                        break;

                    case "-":
                        result = num1 - num2;
                        break;

                    case "*":
                        result = num1 * num2;
                        break;

                    case "/":
                        if (num2 === 0) {
                            display.value = "Cannot divide by 0";

                            firstNumber = "";
                            secondNumber = "";
                            operator = "";
                            isSecondNumber = false;
                            return;
                        }

                        result = num1 / num2;
                        break;
                }

                // Store result as first number
                firstNumber = result.toString();
                secondNumber = "";
            }

            // Set the new operator
            operator = value;
            isSecondNumber = true;

            display.value = firstNumber + operator;

            return;
        }

        // ==========================
        // Clear Button
        // ==========================
        if (value === "clear") {

            display.value = "";

            firstNumber = "";
            secondNumber = "";
            operator = "";
            isSecondNumber = false;

            return;
        }

        // ==========================
        // Backspace Button
        // ==========================
        if (value === "backspace") {

            if (display.value === "") return;

            if (!isSecondNumber) {

                firstNumber = firstNumber.slice(0, -1);
                display.value = firstNumber;

            } else {

                if (secondNumber !== "") {

                    secondNumber = secondNumber.slice(0, -1);
                    display.value = firstNumber + operator + secondNumber;

                } else {

                    operator = "";
                    isSecondNumber = false;
                    display.value = firstNumber;
                }
            }

            return;
        }

        // ==========================
        // Equal Button
        // ==========================
        if (button.classList.contains("equal")) {

            if (
                firstNumber === "" ||
                secondNumber === "" ||
                operator === ""
            ) {
                display.value = "";
                return;
            }

            const num1 = parseFloat(firstNumber);
            const num2 = parseFloat(secondNumber);

            // Division by zero
            if (operator === "/" && num2 === 0) {

                display.value = "error";

                firstNumber = "";
                secondNumber = "";
                operator = "";
                isSecondNumber = false;

                return;
            }

            let result;

            switch (operator) {

                case "+":
                    result = num1 + num2;
                    break;

                case "-":
                    result = num1 - num2;
                    break;

                case "*":
                    result = num1 * num2;
                    break;

                case "/":
                    result = num1 / num2;
                    break;

                default:
                    result = "Error";
            }

            display.value = result;

            firstNumber = result.toString();
            secondNumber = "";
            operator = "";
            isSecondNumber = false;
        }

    });

});