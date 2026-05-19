document.getElementById("filterButton").addEventListener("click", function(){
    let numbers = [5, 12, 3, 28, 7, 45, 2];

    let big = numbers.filter(function(n){
        return n > 10;
    });  

    document.getElementById("screen1").textContent = "number: " + numbers + " | greater than 10: " + big;
 });


document.getElementById("filterButtonObjects").addEventListener("click", function(){
    let products = [
       {name: "laptop", price: 999},
       {name: "mouse", price: 29},
       {name: "keyboard", price: 79},
       {name: "monitor", price: 349},
       {name: "headphones", price: 149}
    ];

    let cheap = products.filter(function(n){
        return n.price < 100;
    })

    let output = cheap.map(function(j){
        return j.name + " - " + j.price + "€";
    }).join(" | ");

    document.getElementById("screen2").textContent = "less than 100€ : " + output;
});


 let products = ["laptop", "mouse" , "keyboard", "monitor", "headphones", "webcam", "ssd"];

showList(products);

document.getElementById("inpute").addEventListener("input", function(){
    
    let value = document.getElementById("inpute").value.toLowerCase();

    let filtered = products.filter(function(p){
        return p.toLowerCase().includes(value);
    });

    showList(filtered);
    
});

function showList(list){
    let ul = document.getElementById("prodlist");
    ul.innerHTML = "";

    for (let i = 0 ; i < list.length ; i++){
        let li  = document.createElement("li");
        li.textContent = list[i];
        ul.appendChild(li);
    }
}

$("#jquery").on("click", function(){
    $("#text").text("changed text");
})

$("#insert").on("click", function(){
    let value = $("#input").val();
    $("#screen4").text(value);
});

$("#clean").on("click", function(){
    $("#input").val("");
    $("#screen4").text(" ");
})

$("#change").on("click",function(){
    $("#paragraph").css("background" , "green");
    $("#paragraph").css("color", "red");
})

$("#hide").on("click", function(){
    $("#paragraph2").hide();
})

$("#show").on("click", function(){
    $("#paragraph2").show();
})

$("#toggle").on("click", function(){
    $("#paragraph2").toggle();
})


document.getElementById("send").addEventListener("click",function(){
    email = document.getElementById("email").value;

    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("errormail").textContent = "Σφάλμα: Έλεγξε το email";
        
      }
})