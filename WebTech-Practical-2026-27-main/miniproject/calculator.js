const firstInput = document.getElementById("first");
const secondInput = document.getElementById("second");
const result = document.getElementById("result");

document.querySelectorAll("button[data-op]").forEach(function (button) {
  button.addEventListener("click", function () {
    const a = Number(firstInput.value);
    const b = Number(secondInput.value);
    if (firstInput.value === "" || secondInput.value === "") {
      result.textContent = "Please enter both numbers.";
      return;
    }
    let answer;
    switch (button.dataset.op) {
      case "+": answer = a + b; break;
      case "-": answer = a - b; break;
      case "*": answer = a * b; break;
      case "/":
        if (b === 0) { result.textContent = "Cannot divide by zero."; return; }
        answer = a / b;
        break;
    }
    result.textContent = "Result: " + answer;
  });
});
