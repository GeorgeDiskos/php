<?php 

    $host = 'localhost:3308';
    $database = 'books';
    $username = 'root';
    $password = '';


    try{

        $conn = new PDO("mysql:host=$host;dbname=$database",$username,$password);
        $conn->setAttribute(PDO::ATTR_ERRMODE,PDO::ERRMODE_EXCEPTION);
        echo 'success';

    }catch(PDOException $e){
        die("error".$e->getMessage());
    }

?>