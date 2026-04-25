
<?php require_once 'db/config.php';
      $title = 'Inster User';
      require_once 'includes/header.php';

      
?>

<main>
    <form action="post.php" method = "post">
        <label for="id">id</label>
        <input type="text" name = "id">
        <label for="username">Username</label>
        <input type="text" name = "username">
        <label for="lastname">Last Name</label>
        <input type = "text" name = "lastname">
        <input type="submit" value = "Inser user">
    </form>
</main>
