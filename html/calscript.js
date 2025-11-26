const expression = document.getElementById("expression");
const result = document.getElementById("result");

function append(value) {
  expression.textContent += value;
}

function clearDisplay() {
  expression.textContent = "";
  result.textContent = "";
}

function deleteChar() {
  expression.textContent = expression.textContent.slice(0, -1);
}

function calculate() {
  try {
    let res = eval(expression.textContent);
    if (res === undefined) return;
    result.textContent = res;
  } catch (error) {
    result.textContent = "Error";
  }
}

// Keyboard support
document.addEventListener("keydown", function (event) {
  const key = event.key;
  if (/[0-9+\-*/.%]/.test(key)) {
    append(key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    deleteChar();
  } else if (key === "Escape") {
    clearDisplay();
  }
});
