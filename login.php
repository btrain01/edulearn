<?php
session_start(); // start session for login tracking
require 'db.php'; // connect to the database


if (isset($_POST['email']) && isset($_POST['password'])) {
    $email = $_POST['email'];
    $password = $_POST['password'];

    // Fetch user from database
    $stmt = $conn->prepare("SELECT id, username, password FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 1) {
        $user = $result->fetch_assoc();

        // Verify password
        if (password_verify($password, $user['password'])) {
            // Password is correct, set session variables
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['username'] = $user['username'];

            // Redirect to homepage
            echo "<script>alert('Login successful');window.location='home.php'</script>";
            header("Location: home.php");
            exit();
        } else {
            echo "<script>alert('Invalid password');window.location='auth.php'</script>";
            
        }
    } else {
        echo "<script>alert('User does not exist!');window.location='auth.php'</script>";
    }

    $stmt->close();
} else {
    echo "<script>alert('Please fill in both fields!');window.location='auth.php'</script>";
}

$conn->close();
?>