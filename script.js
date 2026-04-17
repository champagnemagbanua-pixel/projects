const operationSelect = document.getElementById("operation");
const inputsDiv = document.getElementById("inputs");
const resultText = document.getElementById("result");

operationSelect.addEventListener("change", renderInputs);

function renderInputs() {
    const op = operationSelect.value;
    inputsDiv.innerHTML = "";

    if (op === "factorial") {
        inputsDiv.innerHTML = `<input type="number" id="num" placeholder="Enter a number">`;
    } else {
        inputsDiv.innerHTML = `
            <input type="number" id="num1" placeholder="Enter first number">
            <input type="number" id="num2" placeholder="Enter second number">
        `;
    }
}

function calculate() {
    const op = operationSelect.value;
    let result;

    if (op === "factorial") {
        const n = parseInt(document.getElementById("num").value);

        if (n < 0) {
            resultText.innerText = "Factorial not defined for negatives";
            return;
        }

        result = 1;
        for (let i = 1; i <= n; i++) {
            result *= i;
        }

    } else {
        const a = parseFloat(document.getElementById("num1").value);
        const b = parseFloat(document.getElementById("num2").value);

        switch (op) {
            case "add":
                result = a + b;
                break;
            case "subtract":
                result = a - b;
                break;
            case "multiply":
                result = a * b;
                break;
            case "divide":
                if (b === 0) {
                    resultText.innerText = "Cannot divide by zero";
                    return;
                }
                result = a / b;
                break;
            case "power":
                result = Math.pow(a, b);
                break;
            default:
                resultText.innerText = "Select an operation";
                return;
        }
    }

    resultText.innerText = "Result: " + result;
}