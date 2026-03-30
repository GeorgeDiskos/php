<?php

    $host = 'localhost:3308';
    $database = 'users';
    $username = 'root';
    $password = "";

    try {
        
        $conn = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4",$username,$password);
        $conn->setAttribute(PDO::ATTR_ERRMODE,PDO::ERRMODE_EXCEPTION);
        echo 'success';

    }catch(PDOException $e)
    {
        die("Sfalma". $e->getMessage());
    }

?>