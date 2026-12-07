const filterItems = document.querySelectorAll("#filterMenu span[data-cat]");
const productCards = document.querySelectorAll(".card");
const addButtons = document.querySelectorAll(".add-btn");
const viewAllBtn = document.getElementById("viewAllBtn");

function applyFilter(category) {
	filterItems.forEach((item) => {
		item.classList.toggle("active", item.dataset.cat === category);
	});

	productCards.forEach((card) => {
		card.style.display =
			category === "all" || card.dataset.cat === category ? "block" : "none";
	});
}

filterItems.forEach((item) => {
	item.addEventListener("click", () => {
		applyFilter(item.dataset.cat);
	});
});

viewAllBtn.addEventListener("click", () => {
	applyFilter("all");
});

addButtons.forEach((btn) => {
	btn.addEventListener("click", () => {
		alert(`Added "${btn.dataset.name}" to cart!`);
	});
});
