<?php
$conn = new mysqli("localhost", "root", "", "cusac_game");

if ($conn->connect_error) {
    die("Database connection failed");
}
?>
