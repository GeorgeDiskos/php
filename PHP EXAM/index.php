<?php
    require_once 'db/db.php';
    $page_name = "index";
    require_once 'includes/header.php';

    if($_SERVER['REQUEST_METHOD'] === 'POST'){
        $book_title = $_POST['name'];

        $query = "insert into books(book_name) values(:name);";

        $stmt  = $conn -> prepare($query);

        $stmt-> bindParam(":name",$book_title);

        $final = $stmt->execute();

        header("Location: index.php");
        exit;
    }
?>
    <main>
        <form action="" method = "post">
            <label for="name">Name</label>
            <input type="text" name = "name">
            <button type = "submit">Upload Book</button>
        </form>
    </main>

<?php require_once 'includes/footer.php';?>
   