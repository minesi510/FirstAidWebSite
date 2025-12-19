<?php
// Database connection settings
$servername = "localhost";
$username = "root";
$password = "";
$database = "website";

// Create connection
$conn = new mysqli($servername, $username, $password, $database);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Initialize variables
$errorMessage = "";

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $Username = $_POST['Username'];
    $Password = $_POST['Password'];

    // Check for empty fields
    if (empty($Username) || empty($Password)) {
        $errorMessage = "All fields are required.";
    } else {
        // Prepare SQL query to fetch user
        $sql = "SELECT * FROM users WHERE Username = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("s", $Username);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($result->num_rows > 0) {
            $user = $result->fetch_assoc();

            // Verify password
            if (password_verify($Password, $user['Password'])) {
                echo "<script>alert('Login Successful!'); window.location.href='welcome.html';</script>";
            } else {
                $errorMessage = "Invalid password.";
            }
        } else {
            $errorMessage = "User not found.";
        }

        $stmt->close();
    }
}
header('location:LoginForm.html');
// Close connection
$conn->close();
?>

<?php if (!empty($errorMessage)): ?>
    <div class="error"><?= htmlspecialchars($errorMessage); ?></div>
<?php endif; ?>
