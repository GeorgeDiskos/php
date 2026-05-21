let names = [];

document.getElementById("push").addEventListener("click", function() {
    let name = document.getElementById("insertName").value;

    names.push(name);

    
    document.getElementById("pushPopView").textContent = "";

    for (let i = 0 ; i < names.length ; i++){
        document.getElementById("pushPopView").textContent += names[i] + " ";
    }   
    
    
});
document.getElementById("pop").addEventListener("click" , function(){
    names.pop();

    let output = "";
    

    for(let i = 0 ; i < names.length ; i++){
        output = output + names[i] + " ";
    }

    document.getElementById("pushPopView").textContent = output;
});