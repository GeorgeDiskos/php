<?php require_once 'db/config.php'; ?>
<?php


    //step 1 if request method post
    if($_SERVER['REQUEST_METHOD']=== 'POST'){

        //βημα 2 μεταβλητες τα input
        $title = $_POST['title'];
        $author = $_POST['author'];
        $content = $_POST['content'];

        //step 3 sql query
        $sql = "insert into books_list(book_title,book_author,book_content) values(:title,:author,:content);";

        //step 4 prepare the query
        $stmt = $conn->prepare($sql);

        //step 5 bindparam for every variable
        $stmt->bindParam(':title',$title);
        $stmt->bindParam(':author',$author);
        $stmt->bindParam(':content',$content);

        //step 6 execute
        $final = $stmt->execute();

        //step 7 relocation
        header("Location: index.php");
        exit;



    }
    




?>