const countEl = document.querySelector("#order-count");
const addBtn = document.querySelector("#add-btn");
const serveBtn = document.querySelector("#serve-btn");
const closeBtn = document.querySelector("#close-btn");
const board = document.querySelector("#board");

// Special meal elements
const specialBtn = document.querySelector("#special-btn");
const specialName = document.querySelector("#special-name");
const specialImg = document.querySelector("#special-img");

let count = 0;

// Add order
addBtn.addEventListener("click", function () {
  count = count + 1;
  countEl.textContent = count;

  if (count >= 5) {
    countEl.style.color = "crimson";
  } else {
    countEl.style.color = "black";
  }
});

// Serve order
serveBtn.addEventListener("click", function () {
  if (count > 0) {
    count = count - 1;
  }
  countEl.textContent = count;

  if (count >= 5) {
    countEl.style.color = "crimson";
  } else {
    countEl.style.color = "black";
  }
});

// Close kitchen toggle
closeBtn.addEventListener("click", function () {
  board.classList.toggle("closed");
});

// Today's special
specialBtn.addEventListener("click", async function () {
  const response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/random.php"
  );
  const data = await response.json();
  const meal = data.meals[0];

  specialName.textContent = meal.strMeal;
  specialImg.src = meal.strMealThumb;
});