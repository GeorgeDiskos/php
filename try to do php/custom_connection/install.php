<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style.css">
    <title>Install</title>
</head>
<body>
    <h1>Εγκατάσταση Σύνδεσης</h1>
    <form action="setup.php" method="post">
        <label for="">Όνομα Βάσης Δεδομένων:</label>
        <input type="text" name="dbname">
        <label for="">Όνομα Χρήστη: </label>
        <input type="text" name="username">
        <label for="">Κωδικός Πρόσβασης: </label>
        <input type="text" name="password">
        <label for="">Φιλοξενία: </label>
        <input type="text" name="host">
        <label for="">Θύρα: </label>
        <input type="text" name="port">
        <input type="submit" value="Επόμενο βήμα">
    </form>
</body>
</html>