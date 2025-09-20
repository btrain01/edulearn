<?php
session_start();
$conn = new mysqli('localhost', 'root', '', 'elearningdb');

if ($conn->connect_error) {
    die(json_encode(["success" => false, "error" => "Database connection failed."]));
}

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["success" => false, "error" => "User not logged in."]);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $correctAnswers = (int)$_POST['correctAnswers'];
    $userId = $_SESSION['user_id'];

    // Check if progress record exists
    $checkProgress = $conn->prepare("SELECT * FROM user_progress WHERE user_id = ?");
    $checkProgress->bind_param("i", $userId);
    $checkProgress->execute();
    $result = $checkProgress->get_result();

    if ($result->num_rows > 0) {
        // Update existing record
        $update = $conn->prepare("UPDATE user_progress SET quizzes_completed = quizzes_completed + 1, total_correct_answers = total_correct_answers + ? WHERE user_id = ?");
        $update->bind_param("ii", $correctAnswers, $userId);
        $update->execute();
    } else {
        // Insert new record
        $insert = $conn->prepare("INSERT INTO user_progress (user_id, quizzes_completed, total_correct_answers) VALUES (?, 1, ?)");
        $insert->bind_param("ii", $userId, $correctAnswers);
        $insert->execute();
    }

    echo json_encode(["success" => true, "message" => "Progress updated successfully!"]);
}

$conn->close();
?>
