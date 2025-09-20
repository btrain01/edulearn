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
  <title>Home | EduLearn</title>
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
      <a class="active" href="home.php"><i class="fa-solid fa-house"></i>Home</a>
      <a href="progress.php"><i class="fa-solid fa-chart-simple"></i>Progress</a>
      <a href="pastpapers.php"><i class="fa-solid fa-graduation-cap"></i>Past Papers</a>
      <a href="notes.php"><i class="fa-solid fa-book"></i>Notes</a>
      <a href="quiz.php"><i class="fa-solid fa-pen-to-square"></i>Quizzes</a>

    </nav>
  </aside>

  <main class="content">
    <img id="hero-img" src="image/undraw_education_3vwh.svg" alt="">
    <section class="hero">
      <div class="hero-text">
        <h1>Welcome to EduLearn</h1>
        <p>Your online hub for smart and flexible learning. Start learning from top-quality resources today.</p>
        <a href="notes.php" class="btn">Browse Courses</a>
      </div>
    </section>


    <h1 style="text-align: center; padding: 1.5rem;">Here's what you can do with EduLearn</h1>
    <section class="features">
      <div class="feature">
        <img src="image/undraw_learning_2jue.svg" alt="">
        <h3>Flexible Learning</h3>
        <p>Access courses anytime, anywhere from your preferred device.</p>
      </div>
      <div class="feature">
        <img src="image/undraw_quiz_zvhe.svg" alt="">
        <h3>Interactive Quizzes</h3>
        <p>Test your knowledge with engaging multiple-choice quizzes.</p>
      </div>
      <div class="feature">
        <img src="image/undraw_progress-data_gvcq.svg" alt="">
        <h3>Track Progress</h3>
        <p>Monitor your progress on quizzes attempted and questions answered.</p>
      </div>
    </section>

    <section class="contact" id="contact">
      <h2>Contact Us</h2>
      <p>If you have any questions or feedback, feel free to reach out!</p>
      <form action="send_email.php" method="POST" class="contact-form">
        <div class="form-group">
          <input type="text" name="name" placeholder="Your Name" required>
        </div>
        <div class="form-group">
          <input type="email" name="email" placeholder="Your Email" required>
        </div>
        <div class="form-group">
          <textarea name="message" rows="5" placeholder="Your Message" required></textarea>
        </div>
        <button type="submit" class="btn">Send Message</button>
      </form>
    </section>


    <footer>
      <p>&copy; 2025 EduLearn. All rights reserved.</p>
    </footer>
  </main>

  <script src="script.js"></script>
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