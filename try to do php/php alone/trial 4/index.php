    <?php
        
        require_once 'db/config.php';
        $page_title = "home";
        require_once 'includes/header.php';
    ?>
    <main>
        <h2>main</h2>

        <form action="post.php" method = "post">
            <label for="title">book title:</label>
            <input type="text" id = "title" name = "title">
            <label for="author">book author:</label>
            <input type="text" id = "author" name = "author">
            <label for="content">content:</label>
            <textarea name = "content"></textarea>
            <button type = "submit">upload</button>
        </form>

    </main>
   
    <?php
        require_once 'includes/footer.php'
    ?>