<?php require_once 'db/config.php'; ?>
<?php require_once 'includes/header.php'; ?>
<?php 

    $sql = "SELECT day,hours FROM calendar";
    $stmt = $conn->prepare($sql);
    $stmt->execute();

    $values = $stmt->fetchAll(PDO::FETCH_ASSOC); 

?>

    <main>
       <table>
        <thead>
            <tr>
                <th>Day</th>
                <th>Hours</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach($values as $calendar): ?>
                <tr>
                    <td><?php echo htmlspecialchars($calendar['day']); ?></td>
                    <td><?php echo htmlspecialchars($calendar['hours']); ?></td>
                </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
    
    <iframe class = "map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3032.9244542394435!2d22.199156375488414!3d40.52116084927756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13579384b6c802c1%3A0xf0ba53d282637bde!2sDimos%20Intos%20Luxury%20Hair%20House!5e0!3m2!1sel!2sgr!4v1777316229200!5m2!1sel!2sgr" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>

    <form action="" method = "post">
        
    </form>
    </main>
<?php require_once 'includes/footer.php'; ?>