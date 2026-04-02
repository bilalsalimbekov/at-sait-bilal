const cars = [
    {name: "Toyota Camry", price: 25000, category: "Sedan", img: "https://via.placeholder.com/250?text=Toyota+Camry"},
    {name: "BMW X5", price: 60000, category: "SUV", img: "https://via.placeholder.com/250?text=BMW+X5"},
    {name: "Ford Mustang", price: 40000, category: "Sport", img: "https://via.placeholder.com/250?text=Ford+Mustang"}
    // ... (кошумча машиналарды жазыңыз)
];

const container = document.getElementById("carContainer");
const cartIndicator = document.getElementById("cartIndicator");
const cartContainer = document.getElementById("cartContainer");
const cartItems = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");
const closeCartBtn = document.getElementById("closeCart");

let cart = [];

function displayCars(list) {
    container.innerHTML = "";
    list.forEach(car => {
        const card = document.createElement("div");
        card.className = "car-card";
        card.innerHTML = `
            <img src="${car.img}" alt="${car.name}">
            <h2>${car.name}</h2>
            <p>Категория: ${car.category}</p>
            <p>Баасы: $${car.price.toLocaleString()}</p>
            <button onclick="addToCart('${car.name}', ${car.price})">Купить</button>
        `;
        container.appendChild(card);
    });
}

function addToCart(name, price) {
    cart.push({name, price});
    updateCart();
    cartIndicator.classList.add("pulse");
    setTimeout(() => cartIndicator.classList.remove("pulse"), 500);
}

function updateCart() {
    cartIndicator.textContent = Корзина: ${cart.length};
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `<span>${item.name} ($${item.price.toLocaleString()})</span>
                         <button onclick="removeFromCart(${index})">❌</button>`;
        cartItems.appendChild(div);
    });
    totalPriceEl.textContent = Жалпы баа: $${total.toLocaleString()};
    setupPaypal(total);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

cartIndicator.addEventListener("click", () => {
    cartContainer.style.display = "block";
});

closeCartBtn.addEventListener("click", () => {
    cartContainer.style.display = "none";
});

document.getElementById("filterBtn").addEventListener("click", () => {
    const brand = document.getElementById("searchBrand").value.toLowerCase();
    const min = parseInt(document.getElementById("minPrice").value) || 0;
    const max = parseInt(document.getElementById("maxPrice").value) || Infinity;
    const sortVal = document.getElementById("sortPrice").value;
    const category = document.getElementById("categoryFilter").value;

    let filtered = cars.filter(car => 
        car.name.toLowerCase().includes(brand) &&
        car.price >= min &&
        car.price <= max
    );

    if (category) filtered = filtered.filter(car => car.category === category);

    if (sortVal === "asc") filtered.sort((a,b) => a.price - b.price);
    else if (sortVal === "desc") filtered.sort((a,b) => b.price - a.price);

    displayCars(filtered);
});

displayCars(cars);

// PayPal интеграциясы
function setupPaypal(amount) {
    document.getElementById("paypal-button-container").innerHTML = "";
    if (amount === 0) return;
    paypal.Buttons({
        createOrder: (data, actions) => actions.order.create({
            purchase_units: [{ amount: { value: amount } }]
        }),
        onApprove: (data, actions) => actions.order.capture().then(details => {
            alert(`Рахмат! Төлөм ${details.purchase_units[0].amount.value} USD болду.`);
            cart = [];
            updateCart();
        })
    }).render('#paypal-button-container');
}