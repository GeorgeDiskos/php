<?php 
    require_once 'db/db.php';
    $page_name = "view";
    require_once 'includes/header.php';

    $query = "SELECT * FROM books";

    $stmt = $conn->prepare($query);
    $stmt->execute();

    $books = $stmt->fetchAll(PDO::FETCH_ASSOC);
?>

<main>
    <h2>Library</h2>

    <table>
        <tr>
            <th>id</th>
            <th>name</th>

        </tr>
        <?php foreach($books as $book):?>
        <tr>
            <td><?php echo $book['book_id']?></td>
            <td><?php echo $book['book_name']?></td>
        </tr>
        <?php endforeach;?>  
    </table>

</main>

    <?php require_once 'includes/footer.php';?>