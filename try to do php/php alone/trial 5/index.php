    <?php require_once 'db/config.php';
          require_once 'includes/header.php';

          if($_SERVER['REQUEST_METHOD']==='POST'){
            $title = $_POST['title'];
            $author = $_POST['author'];
            $content = $_POST['content'];

            $query = "insert into books_list(book_title,book_author,book_content) values(:title,:author,:content)";

            $stmt = $conn->prepare($query);

            $stmt ->bindParam(':title',$title);
            $stmt ->bindParam(':author',$author);
            $stmt ->bindParam(':content',$content);

            $final = $stmt->execute();

            header("Location: index.php");
            exit;

          }
            
    ?>

    <main>
        <form action="" method = "post">
            <label for="title">Title</label>
            <input type="text" name = "title">
            <label for="author">Author</label>
            <input type="text" name = "author">
            <label for="content">Content</label>
            <input type="text" name = "content">
            <button type = "submit">submit</button>
        </form>
    </main>
    <?php require_once 'includes/footer.php';?>
   