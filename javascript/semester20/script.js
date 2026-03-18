document.getElementById("check").addEventListener("click", function(){
    let name = document.getElementById("name").value;
    let age = Number(document.getElementById("age").value);
    let message = document.getElementById("screen");
    let namepanel = document.getElementById("name");
    let agepanel = document.getElementById("age")

    if(age != ""){
        if(age > 18 && age <= 70){
            message.textContent = name + " can drive";
            namepanel.style.border = "3px solid rgb(0, 167, 25)"
            agepanel.style.border = "3px solid rgb(0, 167, 25)"
            namepanel.style.borderRadius = "3px"
            agepanel.style.borderRadius = "3px"
            message.style.color = " rgb(0, 167, 25)"
        }else if(age <= 18){
            message.textContent = name + " can not drive";
            namepanel.style.border = "3px solid red"
            agepanel.style.border = "3px solid red"
            namepanel.style.borderRadius = "3px"
            agepanel.style.borderRadius = "3px"
            message.style.color = " rgb(255, 0, 0)"
        }else if(age > 70){
            message.textContent = name + " need to renew their driving license";
            namepanel.style.border = "3px solid rgb(255, 128, 0)"
            agepanel.style.border = "3px solid rgb(255, 128, 0)"
            namepanel.style.borderRadius = "3px"
            agepanel.style.borderRadius = "3px"
            message.style.color = " rgb(255, 128, 0)"
        }
    }else {
         message.textContent = "Insert a valid age";
         message.style.color = "rgb(255, 0, 0)";
    }

    
});