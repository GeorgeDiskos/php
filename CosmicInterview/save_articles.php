<?php
$data = file_get_contents("php://input");
$new_article = json_decode($data, true);

if ($new_article) {
    $json_file = 'articles.json';
    $articles = json_decode(file_get_contents($json_file), true);

    // Προσθέτουμε το νέο άρθρο στη λίστα
    $articles[] = $new_article;

    // Αποθήκευση στο JSON
    file_put_contents($json_file, json_encode($articles, JSON_PRETTY_PRINT));

    echo "✔ Το άρθρο αποθηκεύτηκε!";
} else {
    echo "⚠ Σφάλμα: Δεν ελήφθησαν δεδομένα!";
}
?>
