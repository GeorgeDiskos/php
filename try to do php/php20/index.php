<?php require_once 'db/config.php';
$ViewContent = "SELECT * FROM users_info";
$stmt = $conn->prepare($ViewContent);
$stmt->execute();
$users = $stmt->fetchAll();
?>
<?php $page_title = 'Home Page';?>
<?php include_once 'includes/header.php';?>


    <div class="main">
        <h2>View Users Info</h2>

        <table border="1">
            <tr>
                <th>id</th>
                <th>Name</th>
                <th>Lastname</th>
            </tr>
            <?php foreach($users as $user) : ?>
            <tr>
                <td><?php echo $user['id']; ?></td>
                <td><?php echo $user['firstname']; ?></td>
                <td><?php echo $user['lastname']; ?></td>
            </tr>
            <?php endforeach; ?>
        </table>
    </div>

<?php include_once 'includes/footer.php';?>
    