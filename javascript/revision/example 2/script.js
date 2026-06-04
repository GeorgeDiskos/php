class Product{
    constructor(name,price){
        this.name = name;
        this.price = price;
    }
}

let cart = [];

function addToCart(p){
    if(p.price == 0 || p.price < 0) throw new Error("invalid price");
    cart.push(p);  
}


document.getElementById("show").addEventListener("click",function(){
    let p1 = new Product("bread",123);
    let p2 = new Product("milk",1312);
    let p3 = new Product("steak",35);
    try{
         
        addToCart(p1);
        addToCart(p2);
        addToCart(p3);
        document.getElementById("screen").textContent = "products added to cart--- " + p1.name + ": " + p1.price +" | "+ p2.name +": "+ p2.price;
        
        let expensiveProducts = cart.filter(function(p){
            return p.price > 1000;
        })

        

        let printexp = expensiveProducts.map(function(p){
            return p.name +": "+ p.price;
        }).join("|");

        document.getElementById("expensive").textContent = printexp;


        
    }catch(error){
       document.getElementById("screen").textContent = error;
    }
})