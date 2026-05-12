<?php require_once 'db/config.php'; ?>


<?php 

    if($_SERVER['REQUEST_METHOD']=== 'POST'){
        $sql1 = "DELETE FROM about"; 
        $stmt1 = $conn->prepare($sql1);
        $stmt1->execute();
        $title = $_POST['title'];
        $content = $_POST['content'];

        $sql = "insert into about(title, content) values(:title, :content)";
        $stmt = $conn->prepare($sql);

        $stmt->bindParam(':title', $title);
        $stmt->bindParam(':content', $content);
        $result = $stmt->execute();
        header("Location: insert-about.php");
        exit;
    }

?>
<?php require_once 'includes/header.php'; ?>
    <main>
        <form action="" method = "post" class = "flex-form-insert-about">
            <div class="title">
                <label for="title">Title</label>
                <input type="text" placeholder = "title" name = "title"> 
            </div>
            <div class="content">
                <label for="content">Content</label>
                <textarea rows="4" cols="50" placeholder = "Give description" name = "content"></textarea>
            </div>
            <button type = "submit">Upload</button>
        </form>
    </main>
<?php require_once 'includes/footer.php'; ?>