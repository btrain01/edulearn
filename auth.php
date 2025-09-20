<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>Login / Register | EduLearn</title>
</head>

<body>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: #f5f7fa;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
        }

        .auth-container {
            background: white;
            padding: 40px 30px;
            border-radius: 12px;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
            width: 100%;
            max-width: 400px;
            min-width: 300px;
            overflow: hidden;
            position: relative;
        }

        .form input,
        .form button {
            width: 100%;
        }

        /* Responsive media queries */
        @media (max-width: 500px) {
            .auth-container {
                width: 100%;
                min-width: 280px;
                padding: 25px 20px;
            }

            .form h2 {
                font-size: 22px;
            }

            .form input,
            .form button {
                font-size: 16px;
                padding: 10px;
            }

            .switch-link {
                font-size: 14px;
            }
        }

        .auth-image {
            width: 100%;
            max-width: 250px;
            height: auto;
            display: block;
            margin: 0 auto 20px auto;
        }

        @media (max-width: 500px) {
            .auth-container {
                width: 100%;
                min-width: 280px;
                padding: 25px 20px;
            }
        }


        .form h2 {
            margin-bottom: 20px;
            color: #333;
            text-align: center;
        }

        .form input {
            width: 100%;
            padding: 12px;
            margin: 10px 0;
            border: 1px solid #ccc;
            border-radius: 5px;
        }

        .form button {
            width: 100%;
            padding: 12px;
            background-color: purple;
            border: none;
            color: white;
            font-weight: bold;
            border-radius: 5px;
            margin-top: 10px;
            cursor: pointer;
        }

        .form button:hover {
            background-color: darkorchid;
            transition: 0.3s ease-in-out;
        }

        .switch-link {
            text-align: center;
            margin-top: 15px;
            font-size: 14px;
        }

        .switch-link a {
            color: purple;
            text-decoration: none;
        }

        .switch-link a:hover {
            text-decoration: underline;
        }
    </style>
    <div class="auth-container">

        <div id="login-form" class="form">
            <h2>Login with EduLearn</h2>
            <img src="image/undraw_login_weas.svg" alt="Login Illustration" class="auth-image">
            <form action="login.php" method="POST">
                <input type="email" name="email" placeholder="Email" required>
                <input type="password" name="password" placeholder="Password" required>
                <button type="submit">Login</button>
                <p class="switch-link">Don't have an account? <a href="#" id="show-register">Register</a></p>
            </form>
        </div>

        <div id="register-form" class="form" style="display: none;">
            <h2>Register with EduLearn</h2>
            <img src="image/undraw_profile_d7qw.svg" alt="Register Illustration" class="auth-image">
            <form action="register.php" method="POST">
                <input type="text" name="username" placeholder="Username" required>
                <input type="email" name="email" placeholder="Email" required>
                <input type="password" name="password" placeholder="Password" required>
                <button type="submit">Register</button>
                <p class="switch-link">Already have an account? <a href="#" id="show-login">Login</a></p>
            </form>
        </div>

    </div>

    <script>

        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');

        const showRegisterLink = document.getElementById('show-register');
        const showLoginLink = document.getElementById('show-login');

        showRegisterLink.addEventListener('click', (e) => {
            e.preventDefault();
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
        });

        showLoginLink.addEventListener('click', (e) => {
            e.preventDefault();
            registerForm.style.display = 'none';
            loginForm.style.display = 'block';
        });

    </script>
</body>

</html>