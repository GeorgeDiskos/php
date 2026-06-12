<?php 
  require_once 'db/config.php';


  if($_SERVER['REQUEST_METHOD'] === 'POST'){

    $title = $_POST['title'];
    $author = $_POST['author'];
    $content = $_POST['content'];

    $sql = "insert into books_list(book_title,book_author,book_content) values(:title,:author,:content)";

    $stmt = $conn->prepare($sql);

    $stmt->bindParam()

  }

?>