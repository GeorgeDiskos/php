<?php 
    $host = 'localhost:3308';
    $database = 'publickey';
    $username = 'root';
    $password = "";

    try {
        
        $conn = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4",$username,$password);
        $conn->setAttribute(PDO::ATTR_ERRMODE,PDO::ERRMODE_EXCEPTION);
        

    }catch(PDOException $e)
    {
        die("Sfalma". $e->getMessage());
    }
?>

