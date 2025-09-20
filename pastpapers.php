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
    <title>Past Papers | EduLearn</title>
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
            <a class="active" href="pastpapers.php"><i class="fa-solid fa-graduation-cap"></i>Past Papers</a>
            <a href="notes.php"><i class="fa-solid fa-book"></i>Notes</a>
            <a href="quiz.php"><i class="fa-solid fa-pen-to-square"></i>Quizzes</a>
        </nav>
    </aside>

    <main class="content">
        <div class="container">

            <h1 class="heading">Practice Makes Perfect!</h1>

            <div class="image-text-wrapper">
                <img src="image/undraw_exams_d2tf.svg" alt="" class="main-image">
                <p class="sub-heading">
                    Boost your confidence and prepare like a pro by looking at past papers. Whether it's
                    English, Mathematics, Science, or any other subject, consistent practice will sharpen your skills
                    and
                    improve your performance. Don’t just study—practice smart and succeed!
                </p>
            </div>

            <div class="box-container">

                <!-- English -->
                <div class="box">
                    <img src="image/english.png" alt="">
                    <h3>English</h3>
                    <button class="btn btn-view-past-papers" data-modal="modal-english">View Past Papers</button>
                </div>
                <div id="modal-english" class="modal">
                    <div class="modal-content">
                        <span class="close" data-modal="modal-english">&times;</span>
                        <h2>English Past Papers</h2>

                        <div class="grid-container">
                            <div class="grid-item">
                                <img src="thumbs/english.png" alt="English Paper 1">
                                <h3>English P1 (2024)</h3>
                                <div class="btn-group">
                                    <a href="pdf/papers/english_p1_2024.pdf" target="_blank" class="btn">View</a>
                                    <a href="pdf/papers/english_p1_2024.pdf" download class="btn">Download</a>
                                </div>
                            </div>

                            <div class="grid-item">
                                <img src="thumbs/english.png" alt="English Paper 2">
                                <h3>English P2 (2024)</h3>
                                <div class="btn-group">
                                    <a href="pdf/papers/english_p2_2024.pdf" target="_blank" class="btn">View</a>
                                    <a href="pdf/papers/english_p2_2024.pdf" download class="btn">Download</a>
                                </div>
                            </div>

                            <!-- More English past papers here -->
                        </div>

                    </div>
                </div>


                <!-- Mathematics -->
                <div class="box">
                    <img src="image/math.png" alt="">
                    <h3>Mathematics</h3>
                    <button class="btn btn-view-past-papers" data-modal="modal-math">View Past Papers</button>
                </div>
                <div id="modal-math" class="modal">
                    <div class="modal-content">
                        <span class="close" data-modal="modal-math">&times;</span>
                        <h2>Mathematics Past Papers</h2>
                        <div class="grid-container">
                            <div class="grid-item">
                                <img src="thumbs/math.png" alt="Math Paper 1">
                                <h3>Math P1 (2022)</h3>
                                <div class="btn-group">
                                    <a href="pdf/papers/maths_p1_2022.pdf" target="_blank" class="btn">View</a>
                                    <a href="pdf/papers/maths_p1_2022.pdf" download class="btn">Download</a>
                                </div>
                            </div>
                            <div class="grid-item">
                                <img src="thumbs/math.png" alt="Math Paper 2">
                                <h3>Math P2 (2023)</h3>
                                <div class="btn-group">
                                    <a href="pdf/papers/maths_p2_2023.pdf" target="_blank" class="btn">View</a>
                                    <a href="pdf/papers/maths_p2_2023.pdf" download class="btn">Download</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Science -->
                <div class="box">
                    <img src="image/science.png" alt="">
                    <h3>Science</h3>
                    <button class="btn btn-view-past-papers" data-modal="modal-science">View Past Papers</button>
                </div>
                <div id="modal-science" class="modal">
                    <div class="modal-content">
                        <span class="close" data-modal="modal-science">&times;</span>
                        <h2>Science Past Papers</h2>
                        <div class="grid-container">
                            <div class="grid-item">
                                <img src="thumbs/science.png" alt="Science Paper 1">
                                <h3>Science P1 (2024)</h3>
                                <div class="btn-group">
                                    <a href="pdf/papers/science_p1_2024.pdf" target="_blank" class="btn">View</a>
                                    <a href="pdf/papers/science_p1_2024.pdf" download class="btn">Download</a>
                                </div>
                            </div>
                            <div class="grid-item">
                                <img src="thumbs/science.png" alt="Science Paper 2">
                                <h3>Science P2 (2024)</h3>
                                <div class="btn-group">
                                    <a href="pdf/papers/science_p2_2024.pdf" target="_blank" class="btn">View</a>
                                    <a href="pdf/papers/science_p2_2024.pdf" download class="btn">Download</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Biology -->
                <div class="box">
                    <img src="image/biology.png" alt="">
                    <h3>Biology</h3>
                    <button class="btn btn-view-past-papers" data-modal="modal-biology">View Past Papers</button>
                </div>
                <div id="modal-biology" class="modal">
                    <div class="modal-content">
                        <span class="close" data-modal="modal-biology">&times;</span>
                        <h2>Biology Past Papers</h2>
                        <div class="grid-container">
                            <div class="grid-item">
                                <img src="thumbs/biology.png" alt="Biology Paper 1">
                                <h3>Biology P1 (2024)</h3>
                                <div class="btn-group">
                                    <a href="pdf/papers/biology_p1_2024.pdf" target="_blank" class="btn">View</a>
                                    <a href="pdf/papers/biology_p1_2024.pdf" download class="btn">Download</a>
                                </div>
                            </div>
                            <div class="grid-item">
                                <img src="thumbs/biology.png" alt="Biology Paper 2">
                                <h3>Biology P2 (2023)</h3>
                                <div class="btn-group">
                                    <a href="pdf/papers/biology_p2_2023.pdf" target="_blank" class="btn">View</a>
                                    <a href="pdf/papers/biology_p2_2023.pdf" download class="btn">Download</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Civic Education -->
                <div class="box">
                    <img src="image/civic.png" alt="">
                    <h3>Civic Education</h3>
                    <button class="btn btn-view-past-papers" data-modal="modal-civic">View Past Papers</button>
                </div>
                <div id="modal-civic" class="modal">
                    <div class="modal-content">
                        <span class="close" data-modal="modal-civic">&times;</span>
                        <h2>Civic Education Past Papers</h2>
                        <div class="grid-container">
                            <div class="grid-item">
                                <img src="thumbs/civic.png" alt="Civic Education Paper 1">
                                <h3>Civic Education P1 (2020)</h3>
                                <div class="btn-group">
                                    <a href="pdf/papers/civic_p1_2020.pdf" target="_blank" class="btn">View</a>
                                    <a href="pdf/papers/civic_p1_2020.pdf" download class="btn">Download</a>
                                </div>
                            </div>
                            <div class="grid-item">
                                <img src="thumbs/civic.png" alt="Civic Education Paper 2">
                                <h3>Civic Education P1 (2021)</h3>
                                <div class="btn-group">
                                    <a href="pdf/papers/civic_p1_2021.pdf" target="_blank" class="btn">View</a>
                                    <a href="pdf/papers/civic_p1_2021.pdf" download class="btn">Download</a>
                                </div>
                            </div>
                            <div class="grid-item">
                                <img src="thumbs/civic.png" alt="Civic Education Paper 1">
                                <h3>Civic Education P1 (2022)</h3>
                                <div class="btn-group">
                                    <a href="pdf/papers/civic_p1_2022.pdf" target="_blank" class="btn">View</a>
                                    <a href="pdf/papers/civic_p1_2022.pdf" download class="btn">Download</a>
                                </div>
                            </div>
                            <div class="grid-item">
                                <img src="thumbs/civic.png" alt="Civic Education Paper 2">
                                <h3>Civic Education P1 (2023)</h3>
                                <div class="btn-group">
                                    <a href="pdf/papers/civic_p1_2023.pdf" target="_blank" class="btn">View</a>
                                    <a href="pdf/papers/civic_p1_2023.pdf" download class="btn">Download</a>
                                </div>
                            </div>
                            <div class="grid-item">
                                <img src="thumbs/civic.png" alt="Civic Education Paper 1">
                                <h3>Civic Education P1 (2024)</h3>
                                <div class="btn-group">
                                    <a href="pdf/papers/civic_p1_2024.pdf" target="_blank" class="btn">View</a>
                                    <a href="pdf/papers/civic_p1_2024.pdf" download class="btn">Download</a>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                <!-- History -->
                <div class="box">
                    <img src="image/history.png" alt="">
                    <h3>History</h3>
                    <button class="btn btn-view-past-papers" data-modal="modal-history">View Past Papers</button>
                </div>
                <div id="modal-history" class="modal">
                    <div class="modal-content">
                        <span class="close" data-modal="modal-history">&times;</span>
                        <h2>History Past Papers</h2>
                        <p>Content for History past papers goes here.</p>
                    </div>
                </div>

                <!-- Commerce -->
                <div class="box">
                    <img src="image/commerce.png" alt="">
                    <h3>Commerce</h3>
                    <button class="btn btn-view-past-papers" data-modal="modal-commerce">View Past Papers</button>
                </div>
                <div id="modal-commerce" class="modal">
                    <div class="modal-content">
                        <span class="close" data-modal="modal-commerce">&times;</span>
                        <h2>Commerce Past Papers</h2>
                        <p>Content for Commerce past papers goes here.</p>
                    </div>
                </div>

                <!-- Accounts -->
                <div class="box">
                    <img src="image/accounts.png" alt="">
                    <h3>Principles of Accounts</h3>
                    <button class="btn btn-view-past-papers" data-modal="modal-accounts">View Past Papers</button>
                </div>
                <div id="modal-accounts" class="modal">
                    <div class="modal-content">
                        <span class="close" data-modal="modal-accounts">&times;</span>
                        <h2>Principles of Accounts Past Papers</h2>
                        <p>Content for Principles of Accounts past papers goes here.</p>
                    </div>
                </div>

                <!-- Geography -->
                <div class="box">
                    <img src="image/geography.png" alt="">
                    <h3>Geography</h3>
                    <button class="btn btn-view-past-papers" data-modal="modal-geography">View Past Papers</button>
                </div>
                <div id="modal-geography" class="modal">
                    <div class="modal-content">
                        <span class="close" data-modal="modal-geography">&times;</span>
                        <h2>Geography Past Papers</h2>
                        <p>Content for Geography past papers goes here.</p>
                    </div>
                </div>

            </div>

        </div>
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