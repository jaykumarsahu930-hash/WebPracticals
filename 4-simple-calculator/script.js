function calculate(operation) {
  const num1Input = document.getElementById("num1").value;
  const num2Input = document.getElementById("num2").value;
  const resultElement = document.getElementById("result");

  if (num1Input === "" || num2Input === "") {
    resultElement.textContent = "Result: Please enter both numbers.";
    return;
  }

  const num1 = parseFloat(num1Input);
  const num2 = parseFloat(num2Input);

  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    resultElement.textContent = "Result: Invalid number input.";
    return;
  }

  let output;

  switch (operation) {
    case "add":
      output = num1 + num2;
      break;
    case "subtract":
      output = num1 - num2;
      break;
    case "multiply":
      output = num1 * num2;
      break;
    case "divide":
      if (num2 === 0) {
        resultElement.textContent = "Result: Cannot divide by zero.";
        return;
      }
      output = num1 / num2;
      break;
    default:
      resultElement.textContent = "Result: Unknown operation.";
      return;
  }

  resultElement.textContent = `Result: ${output}`;
}
