<?php

// Παίρνουμε τα δεδομένα από το JSON body
$body = file_get_contents("php://input");
$data = json_decode($body, true);

$name    = isset($data["name"])    ? $data["name"]    : "";
$email   = isset($data["email"])   ? $data["email"]   : "";
$message = isset($data["message"]) ? $data["message"] : "";

// Validation
if (empty($name) || empty($email) || empty($message)) {
  echo "Σφάλμα: Συμπλήρωσε όλα τα πεδία";
  exit;
}

// remove επικίνδυνους χαρακτήρες
$name    = htmlspecialchars($name);
$email   = htmlspecialchars($email);
$message = htmlspecialchars($message);

// Email 
$to      = "
giorgosdisk@gmail.com.com
"; 
$subject = "Νέο μήνυμα από: " . $name;
$body    = "Όνομα: "   . $name    . "\n"
         . "Email: "   . $email   . "\n"
         . "Μήνυμα: "  . $message . "\n";

$headers = "From: " . $email . "\r\n"
         . "Reply-To: " . $email . "\r\n";

// edw kanoume send email  
if (mail($to, $subject, $body, $headers)) {
  echo "Το μήνυμά σου στάλθηκε επιτυχώς!";
} else {
  echo "Σφάλμα κατά την αποστολή — δοκίμασε ξανά";
}

?> 