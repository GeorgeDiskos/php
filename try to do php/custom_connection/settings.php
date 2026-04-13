<?php require_once 'db/config.php'; ?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style.css">
    <title>Install</title>
</head>
<body>
    <h1>Στοιχεία Σύνδσεσης</h1>
    <form action="setupadmin.php" method="post">
        <label for="">Τίτλος Ιστοσελίδας:</label>
        <input type="text" name="titlepage">
        <label for="">Όνομα Χρήστη: </label>
        <input type="text" name="username">
        <label for="">Κωδικός Πρόσβασης: </label>
        <input type="text" name="password">
        <label for="">Email: </label>
        <input type="text" name="email">
        <input type="submit" value="Επόμενο Βήμα">
    </form>
</body>
</html>