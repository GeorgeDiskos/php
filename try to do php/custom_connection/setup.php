<?php

if($_SERVER['REQUEST_METHOD'] === 'POST'){

    $host = $_POST['host'];
    $db = $_POST['dbname'];
    $user = $_POST['username'];
    $pass = $_POST['password'];
    $port = $_POST['port'];

    try{
        $conn = new PDO("mysql:host=$host;port=$port", $user, $pass);
        $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        $conn->exec("CREATE DATABASE IF NOT EXISTS `$db`");

        $conn->exec("USE `$db`");

        $conn->exec("CREATE TABLE localdb(
                    localdb_id INT PRIMARY KEY AUTO_INCREMENT,
                    host VARCHAR(255) NOT NULL,
                    dbname VARCHAR(255) NOT NULL,
                    username VARCHAR(255) NOT NULL,
                    password VARCHAR(255),
                    port VARCHAR(255)
                    );"
                );
        
        $stmt = $conn->prepare("INSERT INTO localdb (host, dbname, username, password, port)
                                VALUES (:host, :dbname, :username, :password, :port)");
        
        $stmt->execute([
            ":host" => $host,
            ":dbname" => $db,
            ":username" => $user,
            ":password" => $pass,
            ":port" => $port
        ]);

        $config = "<?php

        \$host = '$host';
        \$db = '$db';
        \$user = '$user';
        \$pass = '$pass';
        \$port = '$port';

            try{
                \$conn = new PDO(\"mysql:host=\$host;dbname=\$db;port=\$port \", \$user, \$pass);
                \$conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            }catch(PDOException \$e){
                die(\" Σφάλμα: \" . \$e->getMessage());
            }
        ?>";

        file_put_contents("db/config.php", $config);

        header("Location: settings.php");
        exite();


    }catch(PDOException $e){
        die("Σφάλμα: " . $e->getMessage());
    }

}

?>