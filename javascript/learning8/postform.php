
<?php
$host     = "localhost:3308";
$user     = "root";
$password = "";
$database = "jslesson125";

$conn = mysqli_connect($host, $user, $password, $database);

// Έλεγχος σύνδεσης
if (!$conn) {
  echo "Σφάλμα σύνδεσης: " . mysqli_connect_error();
  exit;
}
//  jQuery (application/x-www-form-urlencoded)
// ή  js fetch (application/json)
$contentType = isset($_SERVER["CONTENT_TYPE"]) ? $_SERVER["CONTENT_TYPE"] : "";

if (strpos($contentType, "application/json") !== false) {
  // JS  JSON 
  $body = file_get_contents("php://input");
  $data = json_decode($body, true);
  $name  = isset($data["name"])  ? $data["name"]  : "";
  $email = isset($data["email"]) ? $data["email"] : "";
} else {
  // jQuery $_POST
  $name  = isset($_POST["name"])  ? $_POST["name"]  : "";
  $email = isset($_POST["email"]) ? $_POST["email"] : "";
}


if (empty($name) || empty($email)) {
  echo "Σφάλμα: Συμπλήρωσε όλα τα πεδία";
  exit;
}


$name  = mysqli_real_escape_string($conn, $name);//διωχνει ολα τα συμβολα για προστασια απο πιθανον uqeries για κλοπη δεδομενων
$email = mysqli_real_escape_string($conn, $email);

$sql = "INSERT INTO users (name, email) VALUES ('$name', '$email')";

if (mysqli_query($conn, $sql)) {
  echo "OK — Αποθηκεύτηκε: " . $name . " | " . $email;
} else {
  echo "Σφάλμα βάσης: " . mysqli_error($conn);
}

mysqli_close($conn);

?> 