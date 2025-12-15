let count = 0;
const countEl = document.getElementById("count");

document.getElementById("inc").addEventListener("click", function () {
  count++;
  countEl.innerText = count;
});

document.getElementById("dec").addEventListener("click", function () {
  count--;
  countEl.innerText = count;
});
