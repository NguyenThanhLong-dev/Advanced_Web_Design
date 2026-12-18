const searchInput = document.querySelector(".search-form input");
const searchForm = document.querySelector(".search-form");
const productCards = document.querySelectorAll(".product-card");
const navigationLinks = document.querySelectorAll(".main-nav a");

searchInput.addEventListener("input", function () {
	const searchText = searchInput.value.trim().toLowerCase();

	productCards.forEach(function (card) {
		const productName = card.querySelector("h2").textContent.toLowerCase();
		card.hidden = !productName.includes(searchText);
	});
});

searchForm.addEventListener("submit", function (event) {
	event.preventDefault();
});

productCards.forEach(function (card) {
	const addButton = card.querySelector(".add-to-cart");

	addButton.addEventListener("click", function () {
		const productName = card.querySelector("h2").textContent;
		alert("Đã thêm " + productName + " vào giỏ hàng");
	});
});

navigationLinks.forEach(function (link) {
	link.addEventListener("click", function () {
		navigationLinks.forEach(function (item) {
			item.classList.remove("active");
		});

		link.classList.add("active");
	});
});
