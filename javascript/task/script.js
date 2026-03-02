document.getElementById("check").addEventListener("click", function(){
    const age = Number(document.getElementById("input").value);
    const output = document.getElementById("show here");
    const input = document.getElementById("input");

    if(age < 18 && age > 1 ){
        output.textContent = "Access Denied"
        input.style.background = "red"
    }else if(age >= 18 && age < 65){
        output.textContent = "Access Granted"
        input.style.background = "rgb(44, 255, 5)"
    }else {
        output.textContent = "You are too old for party"
        input.style.background = "rgb(255, 183, 0)"
    }
});