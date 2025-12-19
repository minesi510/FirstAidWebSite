function getParameterByName(name) {
    const url = new URL(window.location.href);
    return url.searchParams.get(name);
}

document.addEventListener('DOMContentLoaded', () => {
    // Get payment total from localStorage and ensure it's a valid number
    let paymentTotal = parseFloat(localStorage.getItem('paymentTotal')) || 0.00;

    // Ensure the payment total is displayed with 2 decimal places
    const paymentTotalEl = document.getElementById('paymentTotal');
    if (paymentTotalEl) {
        paymentTotalEl.innerText = `මුළු ගෙවීම් මුදල: රු. ${paymentTotal.toFixed(2)}`;
    }

    // Handle form submission
    const paymentForm = document.getElementById("paymentForm");
    if (paymentForm) {
        paymentForm.addEventListener("submit", function(event) {
            event.preventDefault();
            alert("ඔබේ ගෙවීම සාර්ථකයි! ස්තුතියි.");
            window.location.href = "bill.html"; // Redirect to the bill page after payment
        });
    }

    function handlePaymentSuccess() {
        // Step 1: Fetch cart and items from localStorage
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const items = JSON.parse(localStorage.getItem('items')) || [];
      
        // Step 2: Reduce quantity for each item in the cart
        cart.forEach(cartItem => {
          const product = items.find(item => item.id === cartItem.id);
          if (product && product.quantity > 0) {
            product.quantity -= 1; // reduce the quantity by 1
          }
        });
      
        // Step 3: Save the updated items back to localStorage
        localStorage.setItem('items', JSON.stringify(items));
      
        // Step 4: Clear the cart from localStorage
        localStorage.removeItem('cart');
        document.getElementById('cartCount').textContent = 0;
      
        // Step 5: Notify the user
        alert('ගෙවීම සාර්ථකයි! අයිතම ප්‍රමාණය යාවත්කාලීන කරන ලදි 🛒✅');
      }
      
    

    paymentForm.addEventListener("submit", function(event) {
        event.preventDefault();
        
        // Create an order object
        const orderId = getParameterByName('orderId') || Date.now(); // If not passed, use timestamp
        const order = {
            id: orderId,
            customer: "", // (Optional: Dynamic later)
            amount: `රු. ${paymentTotal.toFixed(2)}`,
            status: "Paid"
        };
    
        // Get existing orders
        let orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push(order);
    
        // Save back to localStorage
        localStorage.setItem('orders', JSON.stringify(orders));
    
        alert("ඔබේ ගෙවීම සාර්ථකයි! ස්තුතියි.");
    
        // Redirect to bill page and pass orderId
        window.location.href = `bill.html?orderId=${orderId}`;
    });
    
  
});

