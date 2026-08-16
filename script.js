const btn = document.getElementById("surprise-btn");
const output = document.getElementById("surprise-text");
const cards = document.querySelectorAll(".card");

btn.addEventListener("click", () => {
  cards.forEach((card) => card.classList.remove("highlight"));

  if (Math.random() < 0.1) {
    output.textContent = "💩 Bugün bok ye! (şaka şaka, tekrar dene 😄)";
    return;
  }

  const random = cards[Math.floor(Math.random() * cards.length)];
  const name = random.dataset.food;
  output.textContent = `Bugün "${name}" yesen nasıl olur? 😋`;

  random.classList.add("highlight");
  random.scrollIntoView({ behavior: "smooth", block: "center" });
});
