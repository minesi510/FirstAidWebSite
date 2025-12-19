function loadCartItems() {
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
    const cartTableBody = document.getElementById("cartTableBody");
    const cartCount = document.getElementById("cartCount");
    const totalItemsEl = document.getElementById("totalItems");
    const totalCostEl = document.getElementById("totalCost");

    // Clear existing cart table rows
    cartTableBody.innerHTML = "";
    
    let totalItems = 0;
    let totalCost = 0;

    // Loop through cart items
    cartItems.forEach((item, index) => {
        totalItems += item.quantity;
        const subtotal = (item.price * item.quantity).toFixed(2);
        totalCost += parseFloat(subtotal);

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.name}</td>
            <td>රු. ${item.price}</td>
            <td>
                <button class="decrease" data-index="${index}">-</button>
                <span>${item.quantity}</span>
                <button class="increase" data-index="${index}">+</button>
            </td>
            <td>රු. ${subtotal}</td>
            <td><button class="remove" data-index="${index}">🗑️</button></td>
        `;
        cartTableBody.appendChild(row);
    });

    // Update summary
    if (cartCount) cartCount.textContent = totalItems;
    if (totalCostEl) totalCostEl.textContent = `මුළු මුදල: රු. ${totalCost.toFixed(2)}`;

    // Event listeners for buttons
    document.querySelectorAll(".increase").forEach(btn => {
        btn.addEventListener("click", increaseQuantity);
    });
    document.querySelectorAll(".decrease").forEach(btn => {
        btn.addEventListener("click", decreaseQuantity);
    });
    document.querySelectorAll(".remove").forEach(btn => {
        btn.addEventListener("click", removeItem);
    });
}

function increaseQuantity(event) {
    const index = event.target.getAttribute("data-index");
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];

    cartItems[index].quantity++;
    localStorage.setItem("cart", JSON.stringify(cartItems));
    loadCartItems();
}

function decreaseQuantity(event) {
    const index = event.target.getAttribute("data-index");
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];

    if (cartItems[index].quantity > 1) {
        cartItems[index].quantity--;
    } else {
        cartItems.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cartItems));
    loadCartItems();
}

function removeItem(event) {
    const index = event.target.getAttribute("data-index");
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];

    cartItems.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cartItems));
    loadCartItems();
}

// When Pay Now button clicked
document.getElementById('payNowBtn').addEventListener('click', () => {
    const total = document.getElementById('totalCost').innerText.replace(/[^\d.]/g, '');
    localStorage.setItem('paymentTotal', total);
    window.location.href = "payment.html";
});

// Load cart on page load
window.addEventListener("DOMContentLoaded", loadCartItems);
