let firstNumber = "";
let secondNumber = "";
let operator = "";
let showingResult = false;

function $(id) {
  return document.getElementById(id);
}

function updateScreen() {
  const expr =
    (firstNumber !== "" ? firstNumber : "0") +
    (operator ? " " + operator + " " : "") +
    (secondNumber !== "" ? secondNumber : "");

  $("expression").textContent = operator || secondNumber ? expr : "—";
  $("result").textContent = getCurrentDisplay();
}

function getCurrentDisplay() {
  if (showingResult) return firstNumber === "" ? "0" : firstNumber;
  if (operator === "") return firstNumber === "" ? "0" : firstNumber;
  return secondNumber === "" ? "0" : secondNumber;
}

function appendDigit(d) {
  if (showingResult && operator === "") clearAll();

  if (operator === "") firstNumber += d;
  else secondNumber += d;

  showingResult = false;
  updateScreen();
}

function setOp(op) {
  if (firstNumber !== "" && operator !== "" && secondNumber !== "") {
    equals();
  }

  if (firstNumber === "") firstNumber = "0";
  operator = op;
  showingResult = false;
  updateScreen();
}

function equals() {
  if (firstNumber === "" || operator === "" || secondNumber === "") {
    updateScreen();
    return;
  }

  const a = parseFloat(firstNumber);
  const b = parseFloat(secondNumber);
  let ans;

  if (operator === "+") ans = a + b;
  if (operator === "−") ans = a - b;
  if (operator === "×") ans = a * b;
  if (operator === "÷") {
    if (b === 0) {
      $("result").textContent = "Error";
      $("expression").textContent = firstNumber + " ÷ " + secondNumber;
      return;
    }
    ans = a / b;
  }

  ans = Math.round((ans + Number.EPSILON) * 1000000000000) / 1000000000000;

  firstNumber = String(ans);
  secondNumber = "";
  operator = "";
  showingResult = true;
  updateScreen();
}

function clearAll() {
  firstNumber = "";
  secondNumber = "";
  operator = "";
  showingResult = false;
  updateScreen();
}

updateScreen();