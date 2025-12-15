let info = document.getElementById("info");
let btn = document.getElementById("toggle");

btn.addEventListener("click", function () {
  if (info.style.display === "none") {
    info.style.display = "block";
  } else {
    info.style.display = "none";
  }
});
