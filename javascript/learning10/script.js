document.getElementById("send").addEventListener("click",function(){
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;


    if(name === "" || email === "" || message === ""){
        document.getElementById("screen").textContent = "blank fields";
    }

    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("screen").textContent = "Μη έγκυρο email";
        return;
    }
    
    fetch("post.php",{
        method: "POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            name : name,
            email : email,
            message : message
        })
    })
    .then(function(response){
        return response.text();
    })
    .then(function(data){
        document.getElementById("screen").textContent = data;
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("message").value = "";
    })
    .catch(function(error){
        document.getElementById("screen").textContent = error.message;
    })
    
})