<?php require_once 'db/config.php'; ?>
<?php require_once 'includes/header.php'; ?>
<?php 
   

$sql = "SELECT * FROM about";
$stmt = $conn->prepare($sql);
$stmt->execute();
$aboutview = $stmt->fetch(PDO::FETCH_ASSOC);

//$sql = "SELECT * FROM about ORDER BY about_id DESC LIMIT 1";
   
    
?>

<main>
   
    <?php if ($aboutview): ?>
    <div class="flex-about">
        <div class="col-1">
            <img class="inside" src="assets/images/inside.jpg" alt="Our place">
        </div>
        <div class="col-2">
            <h2 class="about-us-title"><?php echo $aboutview['title']; ?></h2>
            <p class="about-us-text"><?php echo $aboutview['content']; ?></p>
        </div>
        <?php endif; ?>
    </div>
</main>

<?php require_once 'includes/footer.php'; ?>