// Load items and display in table with links
function loadItems() {
    const items = JSON.parse(localStorage.getItem('items')) || [];
    const tableBody = document.getElementById('itemsTableBody');
    tableBody.innerHTML = "";

    items.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><a href="products.html?id=${item.id}">${item.id}</a></td>
            <td>${item.name}</td>
            <td>${item.price}</td>
            <td>${item.quantity}</td>
            <td>
                <button class="edit-btn" data-id="${item.id}">වෙනස් කරන්න</button>
                <button class="delete-btn" data-id="${item.id}">ඉවත් කරන්න</button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    attachButtonEvents();
}

// Example items - Set to localStorage only if not already saved
if (!localStorage.getItem('items')) {
    const items = [
        { id: "P001", name: "බෙටඩීන්", price: 600, quantity: 25 },
        { id: "P002", name: "උෂ්ණත්වමානය", price: 1500, quantity: 100 },
        { id: "P003", name: "පැරසිටමෝල්", price: 500, quantity: 100 },
        { id: "P004", name: "පිළිස්සුම් ක්‍රීම්", price: 800, quantity: 50 },
        { id: "P005", name: "ගෝස් පෑඩ්", price: 300, quantity: 70 },
        { id: "P006", name: "විෂබීජ නාශක පිසදැමීම්", price: 750, quantity: 45 },
        { id: "P007", name: "කතුරු", price: 550, quantity: 65 },
        { id: "P008", name: "අක්ෂි සේදීමේ ද්‍රාවණය", price: 900, quantity: 80 },
        { id: "P009", name: "මුහුණු ආවරණ", price: 500, quantity: 20 },
        { id: "P0010", name: "ප්ලාස්ටර්", price: 650, quantity: 35 },
        { id: "P011", name: "පුළුන්", price: 700, quantity: 85 },
        { id: "P012", name: "අත්වැසුම්", price: 300, quantity: 40 }
    ];
    localStorage.setItem('items', JSON.stringify(items));
}

// Attach button events
function attachButtonEvents() {
    document.querySelectorAll('.edit-btn').forEach(button => {
        button.addEventListener('click', () => {
            const itemId = button.getAttribute('data-id');
            openEditModal(itemId);
        });
    });

    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', () => {
            const itemId = button.getAttribute('data-id');
            deleteItem(itemId);
        });
    });

   
}

// Open edit modal and fill data
function openEditModal(itemId) {
    const items = JSON.parse(localStorage.getItem('items')) || [];
    const item = items.find(i => i.id === itemId);

    if (item) {
        document.getElementById('editItemId').value = item.id;
        document.getElementById('editItemName').value = item.name;
        document.getElementById('editItemPrice').value = item.price;
        document.getElementById('editQuantity').value = item.quantity;

        document.getElementById('editModal').style.display = 'block';
    }
}

// Save edited item
document.getElementById('editItemForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const id = document.getElementById('editItemId').value;
    const name = document.getElementById('editItemName').value;
    const price = parseFloat(document.getElementById('editItemPrice').value);
    const quantity = parseInt(document.getElementById('editQuantity').value);

    let items = JSON.parse(localStorage.getItem('items')) || [];
    const index = items.findIndex(i => i.id === id);

    if (index !== -1) {
        items[index].name = name;
        items[index].price = price;
        items[index].quantity = quantity;
        localStorage.setItem('items', JSON.stringify(items));
        closeModal();
        loadItems();
    }
});

// Close modal
document.querySelector('.close-btn').addEventListener('click', closeModal);

function closeModal() {
    document.getElementById('editModal').style.display = 'none';
}

// Delete item
function deleteItem(itemId) {
    if (confirm('ඔබට විශ්වාසද මෙම අයිතමය ඉවත් කිරීමට?')) {
        let items = JSON.parse(localStorage.getItem('items')) || [];
        items = items.filter(item => item.id !== itemId);
        localStorage.setItem('items', JSON.stringify(items));
        loadItems();
    }
}



// Load everything when page is ready
window.onload = loadItems;

