<?php require_once 'db/config.php'; ?>
<?php require_once 'includes/header.php'; ?>
<?php 

    $sql = "SELECT * FROM about ORDER BY about_id DESC LIMIT 1";
    $stmt = $conn->prepare($sql);
    $stmt->execute();
    
   
    $aboutview = $stmt->fetch(PDO::FETCH_ASSOC); 
?>

<main>
    <div class="flex-about">
        <?php if ($aboutview): ?>
            <div class="col-1">
                <h2><?php echo $aboutview['title']; ?></h2>
                <p><?php echo $aboutview['content']; ?></p>
            </div>
            <div class="col-2">

            </div>
        <?php else: ?>
            <p>Δεν υπάρχει περιεχόμενο ακόμα.</p>
        <?php endif; ?>
    </div>
</main>

<?php require_once 'includes/footer.php'; ?>