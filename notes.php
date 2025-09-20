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
    <title>Notes | EduLearn</title>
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
            <a class="active" href="notes.php"><i class="fa-solid fa-book"></i>Notes</a>
            <a href="quiz.php"><i class="fa-solid fa-pen-to-square"></i>Quizzes</a>
        </nav>
    </aside>

    <main class="content">
        <div class="container">

            <h1 class="heading">Unlock Your Academic Potential!</h1>

            <div class="image-text-wrapper">
                <img src="image/undraw_reading-a-book_4cap.svg" alt="" class="main-image">
                <p class="sub-heading">
                    Dive into our comprehensive notes for English, Mathematics, Science, Biology, Civic Education,
                    History,
                    Geography, Principles of Accounts, and Commerce.
                </p>
            </div>
            <div class="box-container">

                <div class="box">
                    <img src="image/english.png" alt="">
                    <h3>English</h3>
                    <p>
                        Strengthen your communication skills and master the art of expression.
                    </p>
                    <a href="#" class="btn" data-pdf="pdf/notes/english_notes.pdf">Read Notes</a>
                    <a href="pdf/notes/english_notes.pdf" download class="btn">Download</a>
                </div>

                <div class="box">
                    <img src="image/math.png" alt="">
                    <h3>Mathematics</h3>
                    <p>
                        Sharpen your problem-solving skills with clear, step-by-step explanations.
                    </p>
                    <a href="#" class="btn" data-pdf="pdf/notes/maths_notes.pdf">Read Notes</a>
                    <a href="pdf/notes/maths_notes.pdf" download class="btn">Download</a>
                </div>

                <div class="box">
                    <img src="image/science.png" alt="">
                    <h3>Science</h3>
                    <p>
                        Explore the wonders of the natural world and understand how things work.
                    </p>
                    <a href="#" class="btn" data-pdf="pdf/notes/chemistry_notes.pdf">Read Notes</a>
                    <a href="pdf/notes/chemistry_notes.pdf" download class="btn">Download</a>
                </div>

                <div class="box">
                    <img src="image/biology.png" alt="">
                    <h3>Biology</h3>
                    <p>
                        Discover the secrets of life, from cells to complex living systems.
                    </p>
                    <a href="#" class="btn" data-pdf="pdf/notes/biology_notes.pdf">Read Notes</a>
                    <a href="pdf/notes/biology_notes.pdf" download class="btn">Download</a>
                </div>

                <div class="box">
                    <img src="image/civic.png" alt="">
                    <h3>Civic Education</h3>
                    <p>
                        Learn your rights, responsibilities, and how to be an active citizen.
                    </p>
                    <a href="#" class="btn" data-pdf="pdf/notes/civic_notes.pdf">Read Notes</a>
                    <a href="pdf/notes/civic_notes.pdf" download class="btn">Download</a>
                </div>

                <div class="box">
                    <img src="image/history.png" alt="">
                    <h3>History</h3>
                    <p>
                        Travel through time and uncover the events that shaped our world.
                    </p>
                    <a href="#" class="btn" data-pdf="pdf/notes/history_notes.pdf">Read Notes</a>
                    <a href="pdf/notes/history_notes.pdf" download class="btn">Download</a>
                </div>

                <div class="box">
                    <img src="image/commerce.png" alt="">
                    <h3>Commerce</h3>
                    <p>
                        Learn how businesses operate and the principles behind trade and economics.
                    </p>
                    <a href="#" class="btn" data-pdf="pdf/notes/commerce_notes.pdf">Read Notes</a>
                    <a href="pdf/notes/commerce_notes.pdf" download class="btn">Download</a>
                </div>

                <div class="box">
                    <img src="image/accounts.png" alt="">
                    <h3>Principles of Accounts</h3>
                    <p>
                        Build a solid foundation in managing and recording finances.
                    </p>
                    <a href="#" class="btn" data-pdf="pdf/notes/accounts_notes.pdf">Read Notes</a>
                    <a href="pdf/notes/accounts_notes.pdf" download class="btn">Download</a>
                </div>

                <div class="box">
                    <img src="image/geography.png" alt="">
                    <h3>Geography</h3>
                    <p>
                        Understand our planet—its landscapes, climates, and people.
                    </p>
                    <a href="#" class="btn" data-pdf="pdf/notes/geography_notes.pdf">Read Notes</a>
                    <a href="pdf/notes/geography_notes.pdf" download class="btn">Download</a>
                </div>

            </div>

        </div>
    </main>


    <div id="pdfModal" class="modal">
        <div class="modal-content">
            <span class="close">&times;</span>
            <iframe id="pdfViewer" src="" width="100%" height="500px" style="border:none;"></iframe>
        </div>
    </div>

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