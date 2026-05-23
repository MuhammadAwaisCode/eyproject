<?php
session_start();
include 'connection.php'; // include DB connection

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Get form data
    $name = $_POST['name'];
    $email = $_POST['email'];
    $password = $_POST['password'];
    $dob = $_POST['dob'];
    $phone = $_POST['phone'];
    $cnic = $_POST['cnic'];
    $avatar = $_POST['avatar'];

    // Hash password for security
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // Check if email already exists
    $check = $conn->prepare("SELECT * FROM users WHERE email = ?");
    $check->bind_param("s", $email);
    $check->execute();
    $result = $check->get_result();

    if ($result->num_rows > 0) {
        echo "<script>alert('Email already registered'); window.location='../Register.html';</script>";
        exit();
    }

    // Insert user
    $stmt = $conn->prepare("INSERT INTO users (name, email, password, dob, phone, cnic, avatar) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("sssssss", $name, $email, $hashedPassword, $dob, $phone, $cnic, $avatar);

    if ($stmt->execute()) {
        echo "<script>alert('Registration successful!'); window.location='../Login.html';</script>";
    } else {
        echo "Error: " . $stmt->error;
    }

    $stmt->close();
    $conn->close();
}
?>

