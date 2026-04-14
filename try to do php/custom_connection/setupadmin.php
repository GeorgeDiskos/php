<?php
require_once 'db/config.php'; 

if($_SERVER['REQUEST_METHOD'] === 'POST'){

            $titlepage = $_POST['titlepage'];
            $username = $_POST['username'];
            $password = $_POST['password'];
            $email = $_POST['email'];

            $conn->exec("CREATE TABLE settings (
            setting_id INT PRIMARY KEY AUTO_INCREMENT,
            titlepage VARCHAR(255) NOT NULL,
            domain VARCHAR(255) NOT NULL,
            path VARCHAR(255),
            logo VARCHAR(255),
            favicon VARCHAR(255));");
}


?>