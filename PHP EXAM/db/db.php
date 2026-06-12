<?php

    $host = 'localhost:3308';
    $database = 'book';
    $username = 'root';
    $password = '';

    try{
        $conn = new PDO("mysql:host=$host;dbname=$database",$username,$password);
        $conn->setAttribute(PDO::ERRMODE_EXCEPTION,PDO::ATTR_ERRMODE);
        

    }catch(PDOException $e){
        die("error". $e->getMessage());
    }

?>