<?php
session_start();

if (!isset($_SESSION['username'])) {
    header('Location: login.php');
    exit();
}

$username = $_SESSION['username'];
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Progress | EduLearn</title>
    <link rel="stylesheet" href="style.css" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
        integrity="sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg=="
        crossorigin="anonymous" referrerpolicy="no-referrer" />
    <style>
        body {
            font-family: 'Segoe UI', sans-serif;
            margin: 0;
            padding: 20px;
            background: #eef2f7;
        }

        .dashboard {
            max-width: 1000px;
            margin: auto;
            background: white;
            padding: 2rem;
            border-radius: 10px;
            box-shadow: 0 0 12px rgba(0, 0, 0, 0.1);
        }

        .stats {
            display: flex;
            gap: 2rem;
            margin-top: 2rem;
            flex-wrap: wrap;
        }

        .stat {
            flex: 1 1 45%;
            background: #f9f9f9;
            padding: 1.5rem;
            border-radius: 8px;
            text-align: center;
            box-shadow: 0 0 8px rgba(0, 0, 0, 0.05);
            transition: transform 0.3s ease;
        }

        .stat:hover {
            transform: translateY(-5px);
        }

        .stat h2 {
            margin: 0;
            font-size: 3rem;
            color: #007acc;
        }

        .stat p {
            margin-top: 0.5rem;
            font-size: 1.2rem;
            color: #555;
        }

        a.button {
            display: inline-block;
            margin-top: 30px;
            text-decoration: none;
            color: #fff;
            background: #5145ba;
            padding: 12px 25px;
            border-radius: 5px;
            font-size: 1rem;
        }

        a.button:hover {
            background-color: #45a049;
        }
    </style>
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
            <a class="active" href="progress.php"><i class="fa-solid fa-chart-simple"></i>Progress</a>
            <a href="pastpapers.php"><i class="fa-solid fa-graduation-cap"></i>Past Papers</a>
            <a href="notes.php"><i class="fa-solid fa-book"></i>Notes</a>
            <a href="quiz.php"><i class="fa-solid fa-pen-to-square"></i>Quizzes</a>
        </nav>
    </aside>

    <main class="content">
        <div class="dashboard">
            <h1>Learning Progress</h1>
            <p>Logged in as: <strong><?php echo htmlspecialchars($username); ?></strong></p>

            <div class="stats">
                <div class="stat">
                    <h2 id="quizzesCompleted">0</h2>
                    <p>Quizzes Completed</p>
                </div>
                <div class="stat">
                    <h2 id="questionsAnswered">0</h2>
                    <p>Questions Answered</p>
                </div>
            </div>

            <a href="quiz.php" class="button">Start a New Quiz</a>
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

        // gets the stats from the database for the user progress
            fetch('get_progress.php')
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        document.getElementById('quizzesCompleted').innerText = data.quizzesCompleted;
                        document.getElementById('questionsAnswered').innerText = data.questionsAnswered;
                    } else {
                        console.error('Failed to load progress:', data.error);
                    }
                })
                .catch(error => {
                    console.error('Error fetching progress:', error);
                });

    </script>
</body>

</html>