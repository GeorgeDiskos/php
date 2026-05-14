<?php 
    require_once 'db/config.php';
    $page_title = "article form";
    include_once 'includes/header.php';
   
?>
    <main>
        <div class="form">
            <label for="">Title</label>
            <input type="text" placeholder = "Article Title" name = "title" id = "article_title">
            <label for="">Body</label>
            <textarea name="content" id="article_content" placeholder = "Write your article here"></textarea>
            <label for="">Category</label>
            <select name = "categories" id = "categories_selection">
                <option value="1">Science</option>
                <option value="2">Life</option>
                <option value="3">Nature</option>
                <option value="4">Politics</option>
            </select>
            <button id = "upload_article">Upload</button>
        </div>

        <p id = "error_panel"></p>
       


    </main>

<?php include_once 'includes/footer.php'?>
   