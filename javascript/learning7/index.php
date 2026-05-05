<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>

    <h2>mouseover/mouseout</h2>

    <p id="box1" style = "width:50px; height:50px; background-color:yellow">
        hello
    </p>
    
    <p id = "hoverResult"></p>

    <p id="box2" style = "width:50px; height:50px; background-color:yellow">
        hello
    </p>
    
    <p id = "hoverResult1"></p>

    <h2>keydown</h2>

    <input id = "input" type="text">
    <p id = "hoverResult2"></p>

    <input id = "input2" type="text">
    <p id = "hoverResult3"></p>

    <input id = "input3" type="text">
    <p id = "hoverResult4"></p>

    <input id = "input4" type="text">
    <p id = "hoverResult5"></p>

    <p id="box3" style = "width:50px; height:50px; background-color:yellow">
        hello
    </p>

    <input id = "input5" type="text">
    <p id = "hoverResult6"></p>
    <p id = "hoverResult7"></p>

    <button id = "button">button</button>
    <p id = "hoverResult8"></p>

    <button id = "start">Start</button>
    <button id = "stop">Stop</button>
    <button id = "clear">clear</button>
    <p id = "hoverResult9"></p>

    <button id = "countdown">countdown</button>
    <p id = "hoverResult10">10</p>


    
    <!-- 10. FORM VALIDATION -->
  <h2>10. Form Validation</h2>

  <form id="myForm">

    <div>
      <label>Όνομα:</label><br>
      <input id="nameInput" type="text" placeholder="Γράψε όνομα">
      <p id="nameError" style="color:red;"></p>
    </div>

    <div>
      <label>Email:</label><br>
      <input id="emailInput" type="text" placeholder="Γράψε email">
      <p id="emailError" style="color:red;"></p>
    </div>

    <div>
      <label>Τηλέφωνο (10 ψηφία):</label><br>
      <input id="phoneInput" type="text" placeholder="Γράψε τηλέφωνο">
      <p id="phoneError" style="color:red;"></p>
    </div>

    <div>
      <label>Κωδικός (min 6 χαρακτήρες):</label><br>
      <input id="passInput" type="password" placeholder="Γράψε κωδικό">
      <p id="passError" style="color:red;"></p>
    </div>

    <button type="submit">Υποβολή</button>
    <p id="formResult"></p>

  </form> 
    <script>

    let box1 = document.getElementById("box1");

    box1.addEventListener("mouseover",function(){
        box1.style.background = "red";
        document.getElementById("hoverResult").textContent = "to pontiki mphke";
    });

    box1.addEventListener("mouseout",function(){
        box1.style.background = "yellow";
        document.getElementById("hoverResult").textContent = "to pontiki vgike";
    });


let box2 = document.getElementById("box2");

box2.addEventListener("mousemove", function(event){
    document.getElementById("hoverResult1").textContent = event.clientX + event.clientY;
})

document.getElementById("input").addEventListener("keydown", function(event){
    document.getElementById("hoverResult2").textContent = event.key;
})


document.getElementById("input2").addEventListener("keydown",function(event){
    if (event.key === "Enter"){
         document.getElementById("hoverResult3").textContent = "enter";
    }

    if(event.key === "Escape"){
        document.getElementById("input2").value = "";
        document.getElementById("hoverResult3").textContent = "clean";
    }
})

document.getElementById("input3").addEventListener("input",function(){
    let value = document.getElementById("input3").value;

    document.getElementById("hoverResult4").textContent = value.length;
})

let box3 = document.getElementById("box3");

    box3.addEventListener("mouseover",function(){
        box3.style.background = "red";
        
    });

    box3.addEventListener("mouseout",function(){
        box3.style.background = "blue";
        
    });


document.getElementById("input5").addEventListener("keyup", function(event){
    let value1 = document.getElementById("input5").value;
    

    document.getElementById("hoverResult7").textContent = value1.length ;

    if(event.key === "Escape"){
        document.getElementById("input5").value = "";
    }
})

document.getElementById("input5").addEventListener("keydown", function(event){
    document.getElementById("hoverResult6").textContent = event.key;
});

document.getElementById("button").addEventListener("click", function(){
    document.getElementById("hoverResult8").textContent = "i am waitting....."

    setTimeout(function(){
        document.getElementById("hoverResult8").textContent = "3 seconds"
    },3000);
})

let counter = 0;
let timer = null;

document.getElementById("start").addEventListener("click",function(){
    if(timer !== null)return;
    timer = setInterval(function() {
        counter++;
        document.getElementById("hoverResult9").textContent = counter;
    },1000);
})

document.getElementById("stop").addEventListener("click",function(){
    clearInterval(timer); 
    timer = null;
    document.getElementById("hoverResult9").textContent = "stoped";
    
})

document.getElementById("clear").addEventListener("click",function(){
    clearInterval(timer);
    counter = 0;
    timer = null;
    document.getElementById("hoverResult9").textContent = counter;
})

document.getElementById("countdown").addEventListener("click",function(){
    let count = 10;

    document.getElementById("hoverResult10").textContent = count;

    let cd = setInterval(function(){
        count--;
        document.getElementById("hoverResult10").textContent = count;

        if (count === 0){
            clearInterval(cd);
            document.getElementById("hoverResult10").textContent = "end";
        }
    },1000)
})


document.getElementById("nameInput").addEventListener("input", function() {
      let value = document.getElementById("nameInput").value.trim();
      if (value.length < 3) {
        document.getElementById("nameError").textContent = "Τουλάχιστον 3 χαρακτήρες";
      } else {
        document.getElementById("nameError").textContent = "";
      }
    });

    document.getElementById("emailInput").addEventListener("input", function() {
      let value = document.getElementById("emailInput").value.trim();
      if (!value.includes("@") || !value.includes(".")) {
        document.getElementById("emailError").textContent = "Μη έγκυρο email";
      } else {
        document.getElementById("emailError").textContent = "";
      }
    });

    document.getElementById("phoneInput").addEventListener("input", function() {
      let value = document.getElementById("phoneInput").value.trim();
      if (value.length !== 10 || isNaN(Number(value))) {
        document.getElementById("phoneError").textContent = "10 ψηφία μόνο";
      } else {
        document.getElementById("phoneError").textContent = "";
      }
    });

    document.getElementById("passInput").addEventListener("input", function() {
      let value = document.getElementById("passInput").value;
      if (value.length < 6) {
        document.getElementById("passError").textContent = "Τουλάχιστον 6 χαρακτήρες";
      } else {
        document.getElementById("passError").textContent = "";
      }
    });

    // Submit validation
    document.getElementById("myForm").addEventListener("submit", function(event) {

      event.preventDefault();  // σταματάει την ανανέωση σελίδας

      let name  = document.getElementById("nameInput").value.trim();
      let email = document.getElementById("emailInput").value.trim();
      let phone = document.getElementById("phoneInput").value.trim();
      let pass  = document.getElementById("passInput").value;

      if (name.length < 3) {
        document.getElementById("formResult").textContent = "Σφάλμα: Έλεγξε το όνομα";
        return;
      }

      if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("formResult").textContent = "Σφάλμα: Έλεγξε το email";
        return;
      }

      if (phone.length !== 10 || isNaN(Number(phone))) {
        document.getElementById("formResult").textContent = "Σφάλμα: Έλεγξε το τηλέφωνο";
        return;
      }

      if (pass.length < 6) {
        document.getElementById("formResult").textContent = "Σφάλμα: Έλεγξε τον κωδικό";
        return;
      }

      document.getElementById("formResult").textContent = "✔ Επιτυχής υποβολή!";

    }); 
    </script>
</body>
    
</html>