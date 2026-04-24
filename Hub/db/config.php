<?php 

    $host = "localhost";
    $port = 3308;
    $username = "root";
    $password = "";
    $database = "hub";

    try{
        $conn = new PDO("mysql:host=$host;port=$port;dbname=$database",$username,$password);
        $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
       
    }catch(PDOException $e){
        die("Error: " . $e->getMessage());
    }

?>