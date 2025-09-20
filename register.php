<?php
// Connect to database
$conn = new mysqli('localhost', 'root', '', 'elearningdb');

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// If the form is submitted
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['username']) && isset($_POST['email']) && isset($_POST['password'])) {
        $username = trim($_POST['username']);
        $email = trim($_POST['email']);
        $password = $_POST['password'];

        // First check if username or email already exists
        $checkStmt = $conn->prepare("SELECT id FROM users WHERE username = ? OR email = ?");
        $checkStmt->bind_param("ss", $username, $email);
        $checkStmt->execute();
        $checkStmt->store_result();

        if ($checkStmt->num_rows > 0) {
            $checkStmt->close();
            $conn->close();
            echo "<script>alert('Username or email already exists');window.location='auth.php'</script>";
            exit();
        }
        $checkStmt->close();

        // Hash the password
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

        // Insert user into database
        $stmt = $conn->prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)");
        $stmt->bind_param("sss", $username, $email, $hashedPassword);

        if ($stmt->execute()) {
            $stmt->close();
            $conn->close();
            echo "<script>alert('Registration successful! User created!');window.location='auth.php'</script>";
            exit();
        } else {
            $stmt->close();
            $conn->close();
            echo "<script>alert('Username/email already exists');window.location='auth.php'</script>";
            exit();
        }
    } else {
        $conn->close();
        echo "<script>alert('Registration failed. Missing fields!');window.location='auth.php'</script>";
        exit();
    }
}

$conn->close();
?>
