document.getElementById("slice").addEventListener("click", function(){
    let products = ["laptop", "mouse", "keyboard", "monitor", "headphones"];
    let featured = products.slice(1,4);

    document.getElementById("screen1").textContent = "First: " + products + "   last: " + featured;
});


document.getElementById("splice").addEventListener("click", function(){
    let products = ["laptop", "mouse", "keyboard", "monitor", "headphones"];
    products.splice(1,1);

    document.getElementById("screen2").textContent = "μετα το splice: " + products;
});


document.getElementById("splice2").addEventListener("click", function(){
    let products = ["laptop", "mouse", "monitor", "headphones"];
    products.splice(1 ,0 ,"keyboard");

    document.getElementById("screen3").textContent = "μετα το splice: " + products;
});

class Product {
    constructor(name,price){
        this.name = name;
        this.price = price;
    }
}

document.getElementById("class").addEventListener("click", function(){
    let p1 = new Product("Latptop", 999);

    document.getElementById("screen4").textContent = "p1 name: " + p1.name + " p1.price: " + p1.price + " €";
});

class Product2 {
    constructor(name,price,aaa){
        this.name = name;
        this.price = price;
        this.aaa = aaa;
    }

    total(){
        return this.price * this.aaa;
    }
}

document.getElementById("method").addEventListener("click", function(){
    let p2 = new Product2("Latptop", 999, 9);

    document.getElementById("screen5").textContent = p2.name + " x" + p2.aaa + " = " +  p2.total() + " €";
});

class Product3 {
    constructor(name,price){
        this.name = name;
        this.price = price;
    }

    show(){
        return this.name + " - " + this.price + "€";
    }
}

let cart = [];

cart.push(new Product3("laptop",555));
cart.push(new Product3("phone",777));
cart.push(new Product3("tv",444));

document.getElementById("arrayclass").addEventListener("click", function(){
    let output = "";

    for (let i = 0 ; i < cart.length ; i++){
        output = output + cart[i].show() + " | ";
    }

    document.getElementById("screen6").textContent = output;
});

let cart2= [];
cart2.push(new Product3("Laptop", 999));
cart2.push(new Product3("pc", 888));
cart2.push(new Product3("screen", 1596));

document.getElementById("Array Classes + splice").addEventListener("click", function(){
    cart2.splice(1,1);
    let output = "";

    for(let i = 0; i < cart2.length; i++){
        output = output + cart2[i].show() + " | ";
    }

    document.getElementById("screen7").textContent = output;
})

class Product4 {
    constructor(name,price){
        this.name = name;
        this.price = price;
    }
}

document.getElementById("property").addEventListener("click", function(){
    let p1 = new Product4("Laptop", 999);

    let before = "before: " + p1.name +  " - " + p1.price + "€";

    p1.price = 799;
    p1.name = "laptop pro";

    let after = "after: " + p1.name +  " - " + p1.price + "€";

    document.getElementById("screen8").textContent = before + " | " + after;
})

class Product5 {
    constructor(name,price){
        this.name = name;
        this.price = price;
    }

    show(){
        return this.name + " - " + this.price +"€";
    }
}

document.getElementById("aaa").addEventListener("click", function(){
    let cart = [];

    cart.push(new Product5("laptop",999));
    cart.push(new Product5("Mouse",1542));
    cart.push(new Product5("phone",984));

    let before = cart.map(function(p) {return p.show(); }).join(" | ");
    for(let i = 0; i < cart.length; i++){
        if(cart[i].name === "Mouse"){
            cart.splice(i,1);
            break;
        }
    }

    let after = cart.map(function(p) {return p.show(); }).join(" | ");

    document.getElementById("screen9").textContent = "before: " + before + " | " + "after: " + after;
})


class Product6{
    constructor(name , price){
        this.name = name;
        this.price = price;
    }

    show(){return this.name + " - " + this.price + "€";}
}

document.getElementById("change").addEventListener("click", function(){
    let p1 = new Product6("monitor" , 123);

    let before  = "before" + p1.show();

    p1.updatePrice(299);

    let after = "After" + p1.show();

    document.getElementById("screen10").textContent = before + " | " + after;
})