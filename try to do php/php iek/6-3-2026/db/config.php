<?php
$host = 'localhost';
$port = 3309;
$username = 'root';
$password = "";
$database = "efpldb";

$conn = new PDO("mysql:host=$host;port=$port;dbname=$database", $username, $password);
echo "ΣΥΝΔΕΘΗΚΕ";


?>