<?php require_once 'db/config.php';



if($_SERVER['REQUEST_METHOD']=== 'POST'){
    $id = $_POST['id'];
    $firstname = $_POST['username'];
    $lastname = $_POST['lastname'];

    $sql = "insert into users_info(id, firstname, lastname) values(:id, :firstname, :lastname)";
    $stmt = $conn->prepare($sql);

    $stmt->bindParam(':id', $id);
    $stmt->bindParam(':firstname', $firstname);
    $stmt->bindParam(':lastname', $lastname);
    $result = $stmt->execute();
    header("Location: hello.php");
    exit;

}
?>