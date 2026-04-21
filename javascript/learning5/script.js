// 1----------------------------------------------------------------------------------------------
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

// 2-------------------------------------------------------------------------------------------------------------------------------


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

    // 3-----------------------------------------------------------------------------------------------------------------------

     class Product3 {
      constructor(name, price) {
        this.name  = name;
        this.price = price;
      }

      updatePrice(newPrice) {
        this.price = newPrice;
      }

      show() { return this.name + " - " + this.price + "€"; }
    }

    document.getElementById("changepropertybymethod").addEventListener("click", function() {

      let p1 = new Product3("Monitor", 349);

      let before = "Πριν: " + p1.show();

      p1.updatePrice(299);

      let after = "Μετά: " + p1.show();

      document.getElementById("screen3").textContent =
        before + " | " + after;

    });

    // 4--------------------------------------------------------------------------------------------------------------------------

    class Vehicle {
      constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
      }
      show() {
        return this.brand + " - " + this.speed + "km/h";
      }
    }

    class Car extends Vehicle {
      constructor(brand, speed, doors) {
        super(brand, speed);   
        this.doors = doors;
      }
    }

    document.getElementById("extends").addEventListener("click", function() {

      let c1 = new Car("Toyota", 180, 4);

      document.getElementById("screen4").textContent =
        c1.show() + " | Πόρτες: " + c1.doors;

    });

    // 5------------------------------------------------------------------------------------------------

    class Vehicle2 {
        constructor(brand,speed){
            this.brand = brand;
            this.speed = speed;
        }
        show(){
            return this.brand + " - " + this.speed + "km/h";
        }
    }

    class ElectricCar extends Vehicle2{
        constructor(brand, speed, battery){
            super(brand,speed);
            this.battery = battery;
        }

        show(){
           
                 return super.show() + " | Battery: " + this.battery + "kWh";
                }
        }

        document.getElementById("MotherConstuctor").addEventListener("click",function(){
            let e1 = new ElectricCar("tesla", 250, 100);

            document.getElementById("screen5").textContent = e1.show();
        });

//   6---------------------------------------------------------------------------------------------------------

class Product4{
    constructor(name,price){
        this.name = name;
        this.price = price;
    }

    static compare(p1,p2){
        if(p1.price < p2.price) return p1.name + "is cheaper";
        if(p1.price > p2.price) return p2.name + "is cheaper";
        return "same price";
    }
}

document.getElementById("staticmethod").addEventListener("click",function(){
    let a = new Product4("Laptop", 999);
    let b = new Product4("Mouse",   29);


    let result = Product4.compare(a, b);

    document.getElementById("screen6").textContent = result;
})

// 7----------------------------------------------------------------------------------------------------------

class Product5{
    constructor(name,price){
        this.name = name;
        this.price = price;
    }

    get price(){
        return this._price;
    }

    set price(value){
        if(value < 0) return;
        this._price = value;
    }
}

document.getElementById("getset").addEventListener("click", function(){
    let p1 = new Product5("laptop", 999);

    let r1 = "Start price: " + p1.price;

    p1.price = 799;

    let r2 = "After change to 799: " + p1.price;

    p1.price = -50;
    let r3 = "After change to -50: " + p1.price + "(did not change)";

    document.getElementById("screen7").textContent = 
    r1 + " | " + r2 + " | " + r3;

});

//  8----------------------------------------------------------------------------------------------

class BankAccount{
    #balance = 0;

    constructor(owner, initialBalance){
        this.owner = owner;
        this.#balance = initialBalance;
    }

    deposit(amount){
        if(amount > 0) this.#balance += amount;
    }

    withdraw(amount){
        if(amount > this.#balance) return "Not enought balance";
        this.#balance -= amount;
        return "ok";
    }

    getbalance(){
        return this.owner + " : " + this.#balance + "€";
    }
}

document.getElementById("privatefields").addEventListener("click",function(){
    let acc = new BankAccount("george", 500);
    let r1 = acc.getbalance();

    acc.deposit(200);

    let r2 = "deposit 200€ ->" + acc.getbalance();

    acc.withdraw(100);
    let r3 = "Withdraw 100€ ->" + acc.getbalance();

    let r4 = acc.withdraw(1000);
    let r5 = "Withdraw 1000€ ->" + r4;

    document.getElementById("screen8").textContent = 
    r1 + " | " + r2 + " | " + r3 + " | " + r5;
});
    
// 9---------------------------------------------------------------------------------------------------------------------------------------------

document.getElementById("indexOf").addEventListener("click", function() {

      let name = "Gaming Laptop";

      document.getElementById("screen9").textContent =
        "indexOf('Laptop'): " + name.indexOf("Laptop") +
        " | indexOf('Mouse'): " + name.indexOf("Mouse");

    });

