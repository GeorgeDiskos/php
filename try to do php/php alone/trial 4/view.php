  <?php
        $page_title = "view";
        require_once 'db/config.php';
        require_once 'includes/header.php';

        //step 1 select the shown content
        $sql = "SELECT * FROM books_list";

        //step 2 prepare / execute
        $stmt = $conn->prepare($sql);
        $stmt->execute();

        //step 3 fetch
         $books = $stmt->fetchAll(PDO::FETCH_ASSOC);   

    ?>
    <main>
        <h2>main</h2>



        <!--step 1 show for each-->
        <table>
           
                <tr>
                    <th>name</th>
                    <th>author</th>
                    <th>content</th>
                </tr>
            <?php foreach($books as $book):?>
                <tr>
                    <!--step 2 echo all needed-->
                    <td><?php echo $book['book_title'];?></td>
                    <td><?php echo $book['book_author'];?></td>
                    <td><?php echo $book['book_content'];?></td>
                </tr>
            <?php endforeach;?>
        </table>
            


    </main>

    <?php
        require_once 'includes/footer.php'
    ?>

