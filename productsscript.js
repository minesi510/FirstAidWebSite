let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Set cart count on load
document.getElementById('cartCount').textContent = cart.length;

// Add to cart logic
document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', function () {
    const name = this.getAttribute('data-name');
    const price = parseFloat(this.getAttribute('data-price'));
    const id = this.getAttribute('data-id');

    if (!id) {
      alert('Product ID is missing for this item!');
      return;
    }

    const product = { id, name, price };

    cart.push(product); // ✅ push { id, name, price }
    localStorage.setItem('cart', JSON.stringify(cart));

    document.getElementById('cartCount').textContent = cart.length;

    alert(`${name} (Rs.${price}) එකතු කරන ලදි ✅`);
  });
});

// This function runs when the product page loads
window.onload = function() {
  // Get the product ID from the URL parameters (e.g., product.html?id=P001)
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');  // Fetch the product ID

  // If the product ID is found, load product details
  if (productId) {
      loadProductDetails(productId);
  }
};

// Function to load product details from localStorage
function loadProductDetails(productId) {
  const items = JSON.parse(localStorage.getItem('items')) || [];
  const item = items.find(i => i.id === productId);

  if (item) {
      // Update the product details on the page
      document.getElementById('productName').textContent = item.name;
      document.getElementById('productPrice').textContent = `₨ ${item.price}`;
      document.getElementById('productQuantity').textContent = item.quantity;
      document.getElementById('productDescription').textContent = `This is a placeholder description for ${item.name}`;
  }
}

// Add to Cart button inside product page
document.getElementById('addToCartBtn').addEventListener('click', function() {
  alert('Product added to cart!'); // (you can improve this later to add specific product from page)
});

// Payment success logic
function handlePaymentSuccess() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const items = JSON.parse(localStorage.getItem('items')) || [];

  cart.forEach(cartItem => {
    const product = items.find(item => item.id === cartItem.id);
    if (product) {
      if (product.quantity > 0) {
        product.quantity = product.quantity - 1; // reduce by 1
      }
    }
  });

  localStorage.setItem('items', JSON.stringify(items));

  localStorage.removeItem('cart');
  document.getElementById('cartCount').textContent = 0;

  alert('Payment successful! Product quantities updated 🛒✅');
}


