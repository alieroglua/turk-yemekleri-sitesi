const btn = document.getElementById("surprise-btn");
const output = document.getElementById("surprise-text");
const cards = document.querySelectorAll(".card");

btn.addEventListener("click", () => {
  const random = cards[Math.floor(Math.random() * cards.length)];
  const name = random.dataset.food;
  output.textContent = `Bugün "${name}" yesen nasıl olur? 😋`;

  cards.forEach((card) => card.classList.remove("highlight"));
  random.classList.add("highlight");
  random.scrollIntoView({ behavior: "smooth", block: "center" });
});
