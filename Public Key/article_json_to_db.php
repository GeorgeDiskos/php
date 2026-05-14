<?php 
    require_once 'db/config.php';
    $body = file_get_contents("php://input");
    $data = json_decode($body,true);

    if ($data) {
        echo "Έλαβα τον τίτλο: " . $data["title"]; 
    } else {
        echo "Δεν έλαβα δεδομένα!";
    }

    
    $sql = 'insert into articles(article_title,article_content,category) values(:title,:content,:categories)';
    $stmt = $conn->prepare($sql);

    $stmt->bindParam(':title',$data["title"]);
    $stmt->bindParam(':content',$data["content"]);
    $stmt->bindParam(':categories',$data["category"]);

    $result = $stmt ->execute();
    

?>

