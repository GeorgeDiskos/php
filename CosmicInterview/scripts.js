// 📌 Φόρτωση άρθρων από το JSON
function loadArticles(category) {
    setTimeout(() => { // 🔥 Προσθέτουμε 1s καθυστέρηση για συγχρονισμό
        fetch('articles.json?v=' + new Date().getTime()) // Αποφεύγουμε cache
            .then(response => response.json())
            .then(data => {
                let articlesHTML = "";
                data.forEach((article, index) => {
                    if (!category || article.category === category) {
                        articlesHTML += `
                            <div class="article">
                                <h3><a href="article.html?index=${index}" class="article-link">${article.title}</a></h3>
                                <p>${article.content.substring(0, 100)}...</p>
                                <small>📅 ${article.created_at}</small>
                            </div>
                        `;
                    }
                });
                document.getElementById("articles").innerHTML = articlesHTML;
            })
            .catch(error => console.error("⚠ Σφάλμα φόρτωσης άρθρων:", error));
    }, 1000); // 🕒 Δίνουμε λίγο χρόνο στο JSON να ενημερωθεί!
}



// 📌 Δυναμική επιλογή κατηγορίας από URL
function setCategory() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    if (category) {
        document.getElementById('category').value = category;
    }
}

// 📌 Υποβολή νέου άρθρου
function submitArticle(event) {
    event.preventDefault();

    const title = document.getElementById('title').value;
    const content = document.getElementById('content').value;
    const category = document.getElementById('category').value;
    const created_at = new Date().toISOString().split('T')[0];

    if (title && content && category) {
        fetch('articles.json')
            .then(response => response.json())
            .then(data => {
                data.push({ title, content, category, created_at });

                // Αποθήκευση ενημερωμένου JSON
                fetch('save_articles.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                })
                .then(() => alert("✔ Το άρθρο προστέθηκε!"))
                .catch(error => console.error("⚠ Σφάλμα αποθήκευσης:", error));
            });
    } else {
        alert("⚠ Συμπληρώστε όλα τα πεδία!");
    }
}

// 📌 Κλήση συναρτήσεων όταν φορτώνεται η σελίδα
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("articles")) {
        loadArticles(document.body.getAttribute("data-category"));
    }
    if (document.getElementById("category")) {
        setCategory();
    }
});
