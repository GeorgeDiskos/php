<?php 
if($_SERVER['REQUEST_METHOD'] === 'POST'){

    $host = $_POST['host'];
    $db = $_POST['dbname'];
    $user = $_POST['username'];
    $pass = $POST['password'];
    $port = $_POST['port'];

    try{
        $conn = new PDO("mysql:host=$host;port=$port", $user, $pass);
        $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        $conn->exec("CREATE DATABASE IF NOT EXISTS `$db`");

        $conn->exec("USE `$db`");

        $conn->exec("CREATE TABLE localdb(
        localdb_id INT PRIMARY KEY AUTO);")
    }
}
?>
