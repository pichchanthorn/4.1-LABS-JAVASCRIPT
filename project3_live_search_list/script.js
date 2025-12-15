const search = document.getElementById("search");
const items = document.querySelectorAll("#list li");

const detailBox = document.getElementById("detailBox");
const detailTitle = document.getElementById("detailTitle");
const detailText = document.getElementById("detailText");
const closeDetail = document.getElementById("closeDetail");

/* Live search */
search.addEventListener("keyup", () => {
  const value = search.value.toLowerCase();

  items.forEach(item => {
    item.style.display = item.textContent.toLowerCase().includes(value)
      ? "block"
      : "none";
  });
});

/* Click item to show detail */
items.forEach(item => {
  item.addEventListener("click", () => {
    detailTitle.textContent = item.textContent;
    detailText.textContent = item.dataset.detail;
    detailBox.classList.remove("hidden");
  });
});

/* Close detail */
closeDetail.addEventListener("click", () => {
  detailBox.classList.add("hidden");
});
