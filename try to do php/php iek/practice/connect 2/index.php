
<?php require_once 'db/config.php';
      $title = "index";
      require_once 'includes/header.php';
      $view = "SELECT id FROM users_info";
      $stmt = $conn->prepare($view);
      $stmt->execute();
      $users = $stmt->fetchAll();
?>

<main>
   <a href="hello.php">Insert User</a>

    <?php foreach($users as $users_info): ?>
        <p><?php echo $users_info['id'];?></p>
    <?php endforeach; ?>
        
</main>

<?php
    require_once 'includes/footer.php'
?>