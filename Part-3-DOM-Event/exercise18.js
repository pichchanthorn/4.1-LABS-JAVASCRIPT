const form = document.getElementById("f");
const nameInput = document.getElementById("name");
const error = document.getElementById("error");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // ❌ ទប់ស្កាត់ page reload

  if (nameInput.value === "") {
    error.textContent = "Name is required";
  } else {
    error.textContent = "";
    console.log("Form submitted with name:", nameInput.value);
  }
});
