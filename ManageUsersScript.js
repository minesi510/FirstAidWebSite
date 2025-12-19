// Dummy Users List
let users = [
    { id: 1, name: "සන්දුන් පෙරේරා", email: "sandu@gmail.com", role: "පරිශීලක" },
    { id: 2, name: "නදීකා ලියනගේ", email: "nadika@gmail.com", role: "පරිපාලක" },
  ];
  
  // Load Users into Table
  function loadUsers() {
    const tableBody = document.getElementById('userTableBody');
    tableBody.innerHTML = '';
  
    users.forEach(user => {
      const row = `
        <tr>
          <td>${user.id}</td>
          <td>${user.name}</td>
          <td>${user.email}</td>
          <td>${user.role}</td>
          <td>
            <button class="btn edit-btn" onclick="editUser(${user.id})">සංස්කරණය</button>
            <button class="btn delete-btn" onclick="deleteUser(${user.id})">මකන්න</button>
          </td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
  }
  
  // Open Form Modal
  function openAddUserForm() {
    document.getElementById('formTitle').innerText = "නව පරිශීලකයා එක් කරන්න";
    document.getElementById('userForm').reset();
    document.getElementById('userId').value = '';
    document.getElementById('userFormModal').style.display = 'block';
  }
  
  // Close Modal
  function closeUserForm() {
    document.getElementById('userFormModal').style.display = 'none';
  }
  
  // Save User
  document.getElementById('userForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const id = document.getElementById('userId').value;
    const name = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const role = document.getElementById('role').value;
  
    if (id) {
      // Update Existing
      const user = users.find(u => u.id == id);
      user.name = name;
      user.email = email;
      user.role = role;
    } else {
      // Add New
      const newUser = {
        id: users.length + 1,
        name,
        email,
        role
      };
      users.push(newUser);
    }
  
    closeUserForm();
    loadUsers();
  });
  
  // Edit User
  function editUser(id) {
    const user = users.find(u => u.id === id);
    document.getElementById('formTitle').innerText = "පරිශීලකයා සංස්කරණය කරන්න";
    document.getElementById('userId').value = user.id;
    document.getElementById('username').value = user.name;
    document.getElementById('email').value = user.email;
    document.getElementById('role').value = user.role;
    document.getElementById('userFormModal').style.display = 'block';
  }
  
  // Delete User
  function deleteUser(id) {
    if (confirm('ඔබට විශ්වාසද මෙම පරිශීලකයා මකන්නද?')) {
      users = users.filter(u => u.id !== id);
      loadUsers();
    }
  }
  
  // Initially Load
  loadUsers();
  