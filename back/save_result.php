<?php
require "config.php";

$data = json_decode(file_get_contents("php://input"), true);

$user_id = $data["user_id"];
$score = $data["score"];
$reaction_time = $data["reaction_time"];
$rounds = $data["rounds"];

$stmt = $conn->prepare(
    "INSERT INTO game_results (user_id, score, reaction_time, rounds)
     VALUES (?, ?, ?, ?)"
);

$stmt->bind_param("iidi", $user_id, $score, $reaction_time, $rounds);
$stmt->execute();

echo json_encode(["status" => "success"]);
