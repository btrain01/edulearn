<?php
session_start();
if (!isset($_SESSION['user_id'])) {
  header("Location: auth.php");
  exit();
}
?>

<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Quiz | EduLearn</title>
  <link rel="stylesheet" href="style.css" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
    integrity="sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg=="
    crossorigin="anonymous" referrerpolicy="no-referrer" />
</head>

<body>
  <header>
    <div class="hamburger" id="hamburger">&#9776;</div>
    <h1 class="logo">EduLearn</h1>

    <div class="user-dropdown">
    <button onclick="toggleDropdown()" class="user-button">
      <i class="fa-solid fa-user"></i>
      <?php echo htmlspecialchars($_SESSION['username']); ?> ▼
    </button>
    <div id="dropdown" class="dropdown-content">
      <a href="logout.php"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
    </div>
  </div>

  </header>

  <aside id="sidebar" class="sidebar">
    <nav>
      <a href="home.php"><i class="fa-solid fa-house"></i>Home</a>
      <a href="progress.php"><i class="fa-solid fa-chart-simple"></i>Progress</a>
      <a href="pastpapers.php"><i class="fa-solid fa-graduation-cap"></i>Past Papers</a>
      <a href="notes.php"><i class="fa-solid fa-book"></i>Notes</a>
      <a class="active" href="quiz.php"><i class="fa-solid fa-pen-to-square"></i>Quizzes</a>
    </nav>
  </aside>

  <main class="content">
    <!-- Quiz selection container -->
    <div class="config-container">
      <!-- Quiz config container -->
      <h1 class="config-title"><b>LET'S TAKE A QUIZ!</b></h1>
      <img src="image/undraw_online-test_20lm.svg" alt="">
      <div class="config-option">
        <h3 class="option-title">Select Category</h3>
        <div class="category-options">
          <button class="category-option active">English</button>
          <button class="category-option">Mathematics</button>
          <button class="category-option">Science</button>
          <button class="category-option">Biology</button>
          <button class="category-option">Civic Education</button>
          <button class="category-option">History</button>
          <button class="category-option">Geography</button>
          <button class="category-option">Commerce</button>
          <button class="category-option">Principles of Accounts</button>
        </div>
      </div>

      <div class="config-option">
        <h3 class="option-title">No. of Questions</h3>
        <button class="question-options active">5</button>
        <button class="question-options">10</button>
        <button class="question-options">15</button>
        <button class="question-options">20</button>
        <button class="question-options">25</button>
      </div>
      <button class="start-quiz-btn">Start Quiz</button>
    </div>

    <!-- Quiz question container -->
    <div class="quiz-container">
      <div class="quiz-header">
        <h1 class="quiz-title">Quiz Application</h1>
        <img src="image/undraw_questions_g2px.svg" alt="">
        <div class="quiz-timer">
          <p class="time-duration">15s</p>
        </div>
      </div>

      <div class="quiz-content">
        <h2 class="quiz-question"></h2>

        <ul class="answer-options"></ul>
      </div>
      <div class="quiz-footer">
        <p class="question-status"></p>
        <button class="next-question-btn">Next</button>
      </div>
    </div>

    <!-- Quiz result container -->
    <div class="result-container">
      <img src="image/undraw_certificate_71gt.svg" alt="">
      <h2 class="result-title">Quiz Completed!</h2>
      <p class="result-message"></p>
      <button class="try-again-btn">Attempt Another Quiz</button>
    </div>
  </main>

  <script src="questions.js"></script>
  <script src="quiz.js"></script>
  <script>
    // script for the dropdown menu
  document.addEventListener('DOMContentLoaded', function () {
    // Always hide the dropdown at page load
    document.getElementById('dropdown').style.display = 'none';

    // When user clicks the user button
    document.querySelector('.user-button').addEventListener('click', function (e) {
      e.stopPropagation(); // Prevent click from bubbling to window
      var dropdown = document.getElementById('dropdown');
      dropdown.style.display = (dropdown.style.display === 'block') ? 'none' : 'block';
    });

    // If user clicks outside the dropdown
    window.addEventListener('click', function (e) {
      var dropdown = document.getElementById('dropdown');
      var userButton = document.querySelector('.user-button');

      if (dropdown.style.display === 'block' && !userButton.contains(e.target)) {
        dropdown.style.display = 'none';
      }
    });
  });

  </script>
</body>

</html>