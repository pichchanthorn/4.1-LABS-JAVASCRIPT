document.getElementById("calcBtn").addEventListener("click", () => {
  const a = Number(document.getElementById("num1").value);
  const b = Number(document.getElementById("num2").value);
  const op = document.getElementById("operator").value;

  let result = 0;

  if (op === "+") result = a + b;
  else if (op === "-") result = a - b;
  else if (op === "*") result = a * b;
  else if (op === "/") result = b !== 0 ? a / b : "Error";

  document.getElementById("result").textContent = result;
});
