<?php 
    $host = 'localhost';
    $port = 3308;
    $username = 'root';
    $password = "";
    $database = "trial_1";

    try {
        
        $conn = new PDO("mysql:host=$host;port=$port;dbname=$database;charset=utf8mb4", $username, $password);

        $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        echo "Συνδέθηκες επιτυχώς!"; 
    } 
    catch (PDOException $e) {
       
        die("Αποτυχία σύνδεσης: " . $e->getMessage());
    }
?>