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
