<?php require_once 'db/config.php'; ?>
<?php require_once 'includes/header.php'; ?>
<?php 
    $sql = "SELECT day,hours FROM calendar";
    $stmt = $conn->prepare($sql);
    $stmt->execute();

    $values = $stmt->fetchAll(PDO::FETCH_ASSOC); 
?>

<?php 

    if($_SERVER['REQUEST_METHOD']==='POST'){
        $firstname = $_POST['firstname'];
        $lastname = $_POST['lastname'];
        $phone = $_POST['phone'];
        $email = $_POST['email'];
        $message = $_POST['message'];
        
        $sql = 'INSERT INTO contact (firstname, lastname, phone, email, text) 
                    VALUES (:firstname, :lastname, :phone, :email, :message)';
        $stmt= $conn->prepare($sql);

        $stmt->bindParam(':firstname',$firstname);
        $stmt->bindParam(':lastname',$lastname);
        $stmt->bindParam(':phone',$phone);
        $stmt->bindParam(':email',$email);
        $stmt->bindParam(':message',$message);
        $result = $stmt->execute();
        header("Location: contact.php");
        exit;
     }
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

        <iframe class = "map-contact" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3032.9244542394435!2d22.199156375488414!3d40.52116084927756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13579384b6c802c1%3A0xf0ba53d282637bde!2sDimos%20Intos%20Luxury%20Hair%20House!5e0!3m2!1sel!2sgr!4v1777316229200!5m2!1sel!2sgr" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        
        <form action="" method = "post">
                <div class="firstname">
                    <label for="firstname">First Name:</label>
                    <input type="text" name = "firstname">
                </div>
                <div class="lastname">
                    <label for="lastname">Last Name:</label>
                    <input type="text" name = "lastname">
                </div>
                <div class="phone">
                    <label for="phone">Phone Number:</label>
                    <input type="number" name = "phone">
                </div>
                <div class="email">
                    <label for="mail">Email:</label>
                    <input type="mail" name = "email">
                </div>
                <div class="message">
                    <label for="text">Write your message here:</label>
                    <textarea name="message" id=""></textarea>
                </div>
                <div class="submit">
                    <input type="submit" name = "Send">
                </div>
            </form>

        
   
</main>
<?php require_once 'includes/footer.php'; ?>