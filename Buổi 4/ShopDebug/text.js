const man = [
    {
        id: 1,
        name: "The Cosmo (Đen) Quần short khaki",
        code: "TC1025011BA",
        price: "250.000",
        image: "https://cdn.hstatic.net/products/200000690725/ewcw001_cv_07b9a3cd68af44878bdcd28d2182b0da_1024x1024.webp"
    },
    {
        id: 2,
        name: "Quần baggy đen sang trọng QQ",
        code: "TC1025011BA",
        price: "398.000",
        image: "https://cdn.hstatic.net/products/200000690725/1_1__f6d48fad51ad47ce9700525470e415ff_1024x1024.webp"
    },
    {
        id: 3,
        name: "The Cosmo (Đen) Quần short khaki",
        code: "TC1025011BA",
        price: "300.000",
        image: "https://cdn.hstatic.net/products/200000690725/3_2__06d1830df6ce4c0cb6742c7a8b9d5e7b_1024x1024.webp"
    },
    {
        id: 4,
        name: "The Cosmo (Đen) Quần short khaki",
        code: "TC1025011BA",
        price: "300.000",
        image: "https://cdn.hstatic.net/products/200000690725/5_38e24073842d4d30804b7d44de7b8dd3_1024x1024.webp"
    }
];

const woment = [
    {
        id: 1,
        name: "Váy Fashion",
        code: "TC1025011BA",
        price: "250.000",
        image: "https://pos.nvncdn.com/790194-223281/ps/Dam-Party-2-day-ta-vat-bung.jpg?v=1780555875"
    },
    {
        id: 2,
        name: "Áo thun phối váy ngắn",
        code: "TC1025011BA",
        price: "398.000",
        image: "https://pos.nvncdn.com/790194-223281/ps/Dam-Party-co-tron-chan-vay-cach-dieu.jpg?v=1780555589"
    },
    {
        id: 3,
        name: "Áo khoác",
        code: "TC1025011BA",
        price: "300.000",
        image: "https://pos.nvncdn.com/790194-223281/ps/Ao-kieu-nhun-chan-nguc-co-ngang-1.jpg?v=1778048960"
    }
];

function createProductCard(product) {
    const column = document.createElement("article");
    column.className = "product-card";

    const image = document.createElement("img");
    image.className = "product-image";
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    const content = document.createElement("div");
    content.className = "product-content";

    const name = document.createElement("h2");
    name.className = "product-name";
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = product.price;

    const button = document.createElement("button");
    button.className = "buy-button";
    button.type = "button";
    button.textContent = "Đặt mua";
    button.addEventListener("click", order);

    content.append(name, price, button);
    column.append(image, content);
    return column;
}

function listProducts(query) {
    const searchTerm = (query || "").trim().toLocaleLowerCase("vi");
    const menContainer = document.getElementById("men-products");
    const womenContainer = document.getElementById("women-products");
    let visibleProducts = 0;

    menContainer.replaceChildren();
    womenContainer.replaceChildren();

    man.forEach(function (product) {
        if (matchesSearch(product, searchTerm)) {
            menContainer.appendChild(createProductCard(product));
            visibleProducts++;
        }
    });

    woment.forEach(function (product) {
        if (matchesSearch(product, searchTerm)) {
            womenContainer.appendChild(createProductCard(product));
            visibleProducts++;
        }
    });

    document.getElementById("no-results").hidden = visibleProducts !== 0;
}

function matchesSearch(product, searchTerm) {
    return !searchTerm ||
        product.name.toLocaleLowerCase("vi").includes(searchTerm) ||
        product.code.toLocaleLowerCase("vi").includes(searchTerm);
}

function order() {
    alert("Thank you your order");
}

document.querySelector(".search-form").addEventListener("submit", function (event) {
    event.preventDefault();
    listProducts(document.getElementById("search-input").value);
});

document.getElementById("search-input").addEventListener("input", function (event) {
    listProducts(event.target.value);
});

listProducts("");