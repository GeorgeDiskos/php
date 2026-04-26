<?php

    $host = 'localhost:3308';
    $database = 'aaa';
    $username = 'root';
    $password = '';

    try{
        $conn = new PDO("mysql:host=$host;dbname=$database",$username,$password);
        $conn->setAttribute(PDO::ERRMODE_EXCEPTION,PDO::ATTR_ERRMODE);
        echo 'success';

    }catch(PDOException $ex){
        die("error-------------". $ex->getMessage());
    }

?>