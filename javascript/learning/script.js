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
    const loginMessage = document.getElementById("log-in-message");

    if(username === "george" && password === "1234"){
        loginMessage.textContent = "Log in succes"
        loginMessage.style.background = "green"
        loginMessage.style.color = "white"
    }else{
        loginMessage.textContent = "Log in failed"
        loginMessage.style.background = "red"
        loginMessage.style.color = "white"
    }
}); 

document.getElementById("li add").addEventListener("click", function(){
    const newItem = document.createElement("li");
    const mylist = document.getElementById("my list");

    newItem.textContent = "new item";
    mylist.appendChild(newItem);
});