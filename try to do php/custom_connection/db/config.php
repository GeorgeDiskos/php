<?php

        $host = 'localhost';
        $db = 'database100';
        $user = 'root';
        $pass = '';
        $port = '3308';

            try{
                $conn = new PDO("mysql:host=$host;dbname=$db;port=$port ", $user, $pass);
                $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            }catch(PDOException $e){
                die(" Σφάλμα: " . $e->getMessage());
            }
        ?>