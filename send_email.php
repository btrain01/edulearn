<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $to = "bonganincube893@gmail.com";
    $subject = "New Contact Message";
    $name = strip_tags($_POST['name']);
    $email = strip_tags($_POST['email']);
    $message = strip_tags($_POST['message']);
    
    $body = "Name: $name\nEmail: $email\n\nMessage:\n$message";

    $headers = "From: $email";

    if (mail($to, $subject, $body, $headers)) {
        echo "<script>alert('Message sent successfully!');window.location='home.php'</script>";
    } else {
        echo "<script>alert('Message was unable to send');window.location='home.php'</script>";
    }
}
?>
