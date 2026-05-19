document.getElementById("show").addEventListener("click", function() {

    fetch("https://at.inephost.com/lesson/products.json")
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {

        let list = document.createElement("div");
        list.innerHTML = "";

        // ΔΙΟΡΘΩΣΗ 1: Αφαίρεση των παρενθέσεων από το data.length
        // ΔΙΟΡΘΩΣΗ 2: Προσθήκη 'let i = 0' για να μην γίνει η μεταβλητή i καθολική (global)
        for (let i = 0; i < data.length; i++) { 

            let product = document.createElement("div");
            product.style.border = "1px solid black";
            

            let name = document.createElement("p");
            let price = document.createElement("p");
            let category = document.createElement("p");
            let stock = document.createElement("p");

            name.textContent = "Product Name: " + data[i].name;
            price.textContent = "Product Price: " + data[i].price;
            category.textContent = "Category: "  + data[i].category;
            stock.textContent = "Stock: " + data[i].stock;

            product.appendChild(name);
            product.appendChild(price);
            product.appendChild(category);
            product.appendChild(stock);

            list.appendChild(product);
        }

        // ΔΙΟΡΘΩΣΗ 3: Προσθήκη της λίστας στο body (ή σε κάποιο άλλο στοιχείο) για να φανεί στην οθόνη
        document.body.appendChild(list); 

    })
    .catch(function(error) {
        let errormessage = document.createElement("p");
        errormessage.innerHTML = "error: " + error.message;
        
        // ΔΙΟΡΘΩΣΗ 4: Εμφάνιση του μηνύματος λάθους στην οθόνη αν κάτι πάει στραβά
        document.body.appendChild(errormessage);
    });

});