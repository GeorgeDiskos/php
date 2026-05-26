document.getElementById("show").addEventListener("click", function() {
    let input = document.getElementById("input");
    let screen = document.getElementById("screen");

    let value = input.value;          
    let chars = value.length;         
    let upper = value.toUpperCase();  

    screen.textContent = "characters: " + chars + " uppercase: " + upper;
});

document.getElementById("length").addEventListener("click",function(){
    let text = document.getElementById("input2").value;
    let screen2 = document.getElementById("screen2");

    if(text.includes("hello")){
        screen2.textContent = "hello";
    }else {
        screen2.textContent = "not found";
    }


});

document.getElementById("button3").addEventListener("click", function(){

    let list1 = [1,2,3,4,5,6,7,8,9];
    

    let max = Math.max(...list1);
    let min = Math.min(...list1);

    let sum = list1.reduce(function(total,item){
        return total + item;
    },0);

    document.getElementById("screen3").textContent = "min: " + min + "max: " + max + "total: " + sum;
});

document.getElementById("button4").addEventListener("click", function(){
    let names = ["Γιάννης", "Μαρία", "Ελένη", "Κώστας"];

    let sorted = names.sort();
  
    let spliced = names.splice(1,1);
    names.push("aaaaaa"); 
    document.getElementById("screen4").textContent = spliced + " | " + sorted + " | " + names;
    
});

document.getElementById("button5").addEventListener("click",function(){
    let obj1 = {brand:"bmw", hp:150,color:"red"};
    let output = "";

    for (let key in obj1){
       output += key + ": " + obj1[key] + " ";
    }

     document.getElementById("screen5").textContent = output;
});

document.getElementById("button6").addEventListener("click",function(){

    let list2 = [{name:"laptop",price:50},{name:"headphones",price:10},{name:"mouse",price:7}];

    let output2 = document.getElementById("screen6");

    let expensive = list2.filter(function(p){
        return p.price > 10;
    })

    let hello = expensive.map(function(p){
        return p.name + " " + p.price + "€";
    })

    output2.textContent = hello;

});




