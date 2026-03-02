document.getElementById("button").addEventListener("click",function() {
    console.log("Το κουμπι πατηθηκε");
});



document.getElementById("button-change-color").addEventListener("click",function() {
    const title= document.getElementById("title");
    title.textContent="this is the new text";
    title.style.background="blue";
    title.style.color="white";
});


document.getElementById("show name button").addEventListener("click",function() {
    const name = document.getElementById("input").value;
    document.getElementById("nameResult").textContent = "hello " + name;
});


document.getElementById("addButton").addEventListener("click", function(){
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);
    document.getElementById("result").textContent = "Result = " + (num1 + num2);
});


document.getElementById("login").addEventListener("click", function(){
    const username = String(document.getElementById("username").value);
    const password = String(document.getElementById("password").value);

    if(username === "george" && password === "1234"){
        document.getElementById("log-in-message").textContent = "Log in succes"
        document.getElementById("log-in-message").style.background = "green"
        document.getElementById("log-in-message").style.color = "white"
    }else{
        document.getElementById("log-in-message").textContent = "Log in failed"
        document.getElementById("log-in-message").style.background = "red"
        document.getElementById("log-in-message").style.color = "white"
    }
});