<?php 
//step 1 alla tributes for the connection
$host = 'localhost:3308';
$database = 'books';
$username = 'root';
$password = '';

try{
    // step 2 create a new pdo object 
    $conn = new PDO("mysql:host=$host;dbname=$database;",$username,$password);
    //step 3 call static elements
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

}catch(PDOException $e){
    //step 4 in case of error print its message
    die("error". $e->getMessage());
}
?>