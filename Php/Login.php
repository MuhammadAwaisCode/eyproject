<?php
session_start();
include 'connection.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST['email']; // in your login form, you can use username or email
    $password = $_POST['password'];

    $stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 1) {
        $user = $result->fetch_assoc();
        // Verify password
        if (password_verify($password, $user['password'])) {
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['user_name'] = $user['name'];
            header("Location: ../Dashboard.html");
            exit();
        } else {
            echo "<script>alert('Incorrect password'); window.location='../Login.html';</script>";
        }
    } else {
        echo "<script>alert('Email not registered'); window.location='../Login.html';</script>";
    }

    $stmt->close();
    $conn->close();
}
?>

