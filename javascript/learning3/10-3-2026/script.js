document.getElementById("button").addEventListener("click", function(){
    let i = 1;
    let output = "";

    while (i <= 10){
        output = output + " " + i;
        i++;
    }
    document.getElementById("result").textContent = output;
});

document.getElementById("alert").addEventListener("click", function(){
    alert("hello");
});

document.getElementById("ask name").addEventListener("click", function(){
    let name = prompt("waht's your name: ");

    document.getElementById("nameresult").textContent = "hello " + name;
});

document.getElementById("confirmButton").addEventListener("click", function(){
    let answer = confirm("do you wanna confirm sign up?");
    const   text = document.getElementById("confirmText");

    if(answer){
       text.textContent = "Sign up Completed";
    }else{
        text.textContent = "Sign up failed";
    }
});

let fruits = [];

document.getElementById("showArray").addEventListener("click", function(){

    fruits.push("Apple");
    fruits.push("Banana");
    fruits.push("Peach");

    document.getElementById("arrayView").textContent = fruits;
});

document.getElementById("displayArrayPossition").addEventListener("click", function() {
    document.getElementById("viewArrayPossition").textContent = "1o " + fruits[0] + " | 2o " + fruits[1] + " | 3o " + fruits[2] ;
});

document.getElementById("lenghtUsage").addEventListener("click", function() {
    let output = "";

    for (let i = 0 ; i < fruits.length ; i++){
        output = names[i]  + " ";
    }

    document.getElementById("lenghtUsageDisplay").textContent = output;
});

let names = [];

document.getElementById("push").addEventListener("click" , function(){
    let name = document.getElementById("insertName").value;

    names.push(names);

    let output = "";

    for(let i = 0 ; i < names.length ; i++){
        output = output + names[i] + " ";
    }

     document.getElementById("pushPopView").textContent = output;
});

document.getElementById("pop").addEventListener("click" , function(){
    names.pop();

    let output = "";
    

    for(let i = 0 ; i < names.length ; i++){
        output = output + names[i] + " ";
    }

    document.getElementById("pushPopView").textContent = output;
});