class Product{
    constructor(name,price){
        this.name = name;
        this.price = price;
    }
}

document.getElementById("changeproperty").addEventListener("click", function(){
    let p1 = new Product("Laptop", 999);

    let before = "Πριν: " + p1.name + " - " + p1.price + "€";

    p1.price = 799;
    p1.name =   "laptop pro";

    let after = "Μετα: " + p1.name + " - " + p1.price + "€";

    document.getElementById("screen1").textContent = before + " | " + after;
});

//-------------------------------------------------------------------------------------------------------------------------------


class Product2 {
      constructor(name, price) {
        this.name  = name;
        this.price = price;
      }
      show() { return this.name + " - " + this.price + "€"; }
    }

    document.getElementById("deleteobjectbyarray").addEventListener("click", function() {

      let cart = [];
      cart.push(new Product2("Laptop", 999));
      cart.push(new Product2("Mouse", 29));
      cart.push(new Product2("Keyboard", 79));

      let before = cart.map(function(p) { return p.show(); }).join(" | ");

     
      for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === "Mouse") {
          cart.splice(i, 1);
          break;
        }
      }

      let after = cart.map(function(p) { return p.show(); }).join(" | ");

      document.getElementById("screen2").textContent =
        "Πριν: " + before + " | Μετά: " + after;

    });

    //-----------------------------------------------------------------------------------------------------------------------


    