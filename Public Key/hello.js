document.getElementById("upload_article").addEventListener("click",function(){
     const article = {
        title: document.getElementById("article_title").value,
        content: document.getElementById("article_content").value,
        category: document.getElementById("categories_selection").value
    };
    

        fetch("article_json_to_db.php",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify(article)
     })
     .then(response => response.text())
     .then(msg => {
        document.getElementById("error_panel").textContent = msg;
    })
    .catch(error => {
        document.getElementById("error_panel").textContent = error;
    });

     
});