<?php
// Start session
session_start();

// Database connection
$host = "localhost"; // or 127.0.0.1
$username = "root";  // default for XAMPP
$password = "";      // default for XAMPP (no password)
$database = "firstaid_db"; // change to your database name

$conn = new mysqli($host, $username, $password, $database);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// When form is submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") { 
    // Get form inputs and sanitize
    $username = trim(htmlspecialchars($_POST['username']));
    $email = trim(htmlspecialchars($_POST['email']));
    $contact_number = trim(htmlspecialchars($_POST['contact_number']));
    $password = trim($_POST['password']);

    // Basic form validation
    if (empty($username) || empty($email) || empty($contact_number) || empty($password)) {
        echo "Please fill in all fields.";
        exit();
    }

    // Check if email already exists in the database
    $sql = "SELECT id FROM users WHERE email = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $stmt->store_result();
    
    if ($stmt->num_rows > 0) {
        echo "Email already exists.";
        exit();
    }
    $stmt->close();

    // Hash the password for security
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // Insert into database
    $sql = "INSERT INTO users (username, email, contact_number, password) VALUES (?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);

    if ($stmt) {
        $stmt->bind_param("ssss", $username, $email, $contact_number, $hashedPassword); // Corrected variable here
        if ($stmt->execute()) {
            echo "Registration successful!";
            // Redirect to login page after successful registration
            header("Location: LoginForm.html");
            exit();
        } else {
            echo "Error executing statement: " . $stmt->error;
        }
        $stmt->close();
    } else {
        echo "Error preparing statement: " . $conn->error;
    }
}

$conn->close();
?>
