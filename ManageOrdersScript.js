// Function to load orders
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const tableBody = document.getElementById('ordersTableBody');
    tableBody.innerHTML = ""; // Clear table first

    orders.forEach(order => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.amount}</td>
            <td><span class="status-complete">${order.status}</span></td>
            <td>
                <button class="edit-btn" data-id="${order.id}">වෙනස් කරන්න</button>
                <button class="delete-btn" data-id="${order.id}">ඉවත් කරන්න</button>
            </td>
        `;

        tableBody.appendChild(row);
    });

    // After orders are loaded, attach event listeners
    attachButtonEvents();
}

// Function to attach event listeners for Edit and Delete buttons
function attachButtonEvents() {
    // Edit button event
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const orderId = this.getAttribute('data-id');
            editOrder(orderId);
        });
    });

    // Delete button event
    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const orderId = this.getAttribute('data-id');
            deleteOrder(orderId);
        });
    });
}

function editOrder(orderId) {
    const modal = document.getElementById('editModal');
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orderId = parseInt(orderId); // Convert to number

    const selectedOrder = orders.find(order => order.id === orderId);

    if (selectedOrder) {
        document.getElementById('editOrderId').value = selectedOrder.id;
        document.getElementById('editCustomerName').value = selectedOrder.customer;
        document.getElementById('editAmount').value = selectedOrder.amount;
        
        // Show the modal
        modal.style.display = 'block';
    }
}

// Save changes when the form is submitted
document.getElementById('editOrderForm').addEventListener('submit', function(e) {
    e.preventDefault();

    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    const orderId = parseInt(document.getElementById('editOrderId').value);
    const updatedName = document.getElementById('editCustomerName').value;
    const updatedAmount = parseFloat(document.getElementById('editAmount').value);

    const orderIndex = orders.findIndex(order => order.id === orderId);

    if (orderIndex !== -1) {
        orders[orderIndex].customer = updatedName;
        orders[orderIndex].amount = updatedAmount;
        localStorage.setItem('orders', JSON.stringify(orders));
        loadOrders(); // Refresh the table
        closeModal();
    }
});

// Function to close the modal
function closeModal() {
    const modal = document.getElementById('editModal');
    modal.style.display = 'none';
}

// Close modal when clicking the X button
document.querySelector('.close-btn').addEventListener('click', closeModal);

// Also close modal if clicking outside modal
window.addEventListener('click', function(event) {
    const modal = document.getElementById('editModal');
    if (event.target === modal) {
        closeModal();
    }
});


function deleteOrder(orderId) {
    if (confirm("ඔබට විශ්වාසද මෙම ඇණවුම ඉවත් කිරීමට?")) {
        let orders = JSON.parse(localStorage.getItem('orders')) || [];
        orderId = parseInt(orderId); // Convert orderId to Number first
        orders = orders.filter(order => order.id !== orderId);
        localStorage.setItem('orders', JSON.stringify(orders));
        loadOrders(); // Reload without refreshing the whole page
    }
}

// Load orders when page loads
window.onload = loadOrders;



