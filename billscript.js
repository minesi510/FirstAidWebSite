// Function to display confirmation message when downloading invoice
document.querySelector('.download-btn').addEventListener('click', function() {
    // Create a text content for the invoice
    const invoiceContent = `
        Order ID: #SDGT1254FD
        Payment Method: PayPal
        Transaction ID: TR5425SFE
        Estimated Delivery Date: 29 July 2024

        Products:
        Fresh Oranges (500g): $47.00
        Red Onion (100g): $16.00
        Fresh Yellow Lemon (1kg): $8.00
        Pomegranate (500g): $14.40
        Shipping: $20.00
        Taxes: $5.00
        Coupon Discount: -$10.00

        Total: $74.40
    `;

    // Create a Blob object with the invoice content
    const blob = new Blob([invoiceContent], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'invoice.txt';  // Name of the file to be downloaded
    link.click();  // Trigger the download
});

// Function to simulate order completion behavior
window.onload = function() {
    setTimeout(() => {
        alert('Thank you! Your order has been successfully placed.');
    }, 1000);
};