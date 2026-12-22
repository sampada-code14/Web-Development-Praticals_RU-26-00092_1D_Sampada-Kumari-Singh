function showResult(message) {
    document.getElementById("result").textContent = "Result: " + message;
}

function isEmpty() {
    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;

    if (a === "" || b === "") {
        showResult("Please enter both numbers");
        return true;
    }
    return false;
}

function getNumber(id) {
    return Number(document.getElementById(id).value);
}

// Addition
function add() {
    if (isEmpty()) return;
    showResult(getNumber("num1") + getNumber("num2"));
}

// Subtraction
function subtract() {
    if (isEmpty()) return;
    showResult(getNumber("num1") - getNumber("num2"));
}

// Multiplication
function multiply() {
    if (isEmpty()) return;
    showResult(getNumber("num1") * getNumber("num2"));
}

// Division
function divide() {
    if (isEmpty()) return;

    if (getNumber("num2") === 0) {
        showResult("Cannot divide by zero");
    } else {
        showResult(getNumber("num1") / getNumber("num2"));
    }
}

document.getElementById("addBtn").addEventListener("click", add);
document.getElementById("subBtn").addEventListener("click", subtract);
document.getElementById("mulBtn").addEventListener("click", multiply);
document.getElementById("divBtn").addEventListener("click", divide);
