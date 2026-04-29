<?php require_once 'db/config.php'; ?>
<?php require_once 'includes/header.php'; ?>
    <main>
        <form action="" method = "post"></form>
            <textarea rows="4" cols="50" placeholder = "Give description"></textarea>
            <input type="file" id="image-upload" name="image-upload" accept="image/*">
            <button type = "submit">Upload</button>
        </form>
    </main>
<?php require_once 'includes/footer.php'; ?>