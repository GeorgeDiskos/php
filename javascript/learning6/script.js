document.getElementById("trycatch").addEventListener("click",function(){
    try{
        JSON.parse("wrong text");
    }catch(error){
        document.getElementById("screen1").textContent = "we got error";
    }
});

document.getElementById("error.message").addEventListener("click",function(){
    try{
        JSON.parse("wrong text");
    }catch(error){
        document.getElementById("screen2").textContent = "we got error: " + error.message;
    }
});

function devide(a,b){
    if(b===0)throw new Error("devide by 0");
    return a/b;
}

document.getElementById("throw").addEventListener("click",function(){
    try{
        let result = devide(10,0);
            
    }catch(error){
        document.getElementById("screen4").textContent = "we got error: " + error.message;
    }
});

document.getElementById("inputcheck").addEventListener("click", function(){
    try{
        let value = document.getElementById("input").value;
        if(value === ""){
            throw new Error("blank");
        }

        if(isNaN(value)){
            throw new Error("No number");
        }

        if(value < 0){
            throw new Error("the number cant be negative");
        }

        document.getElementById("screen5").textContent = "Normal number " + value;
       }catch(error){
        document.getElementById("screen5").textContent = "we got error: " + error.message;
    }
});

document.getElementById("jsonparse").addEventListener("click",function(){
    let json = '{"name":"Laptop","price":"999"}';

    let obj = JSON.parse(json);

    document.getElementById("screen6").textContent = obj.name +": "+ obj.price;
})

document.getElementById("stringify").addEventListener("click",function(){
    let obj = {name:"Laptop",price:999};

    let json = JSON.stringify(obj);

    document.getElementById("screen7").textContent = json;
})


document.getElementById("jsonwitharray").addEventListener("click",function(){
    let json = '[{"name":"laptop","price":999},{"name":"monitor","price":555},{"name":"mouse","price":55}]';

    let products = JSON.parse(json);

    let output = "";

    for(let i = 0 ; i < products.length; i++){
        output += products[i].name +" - "+ products[i].price +"€  ";
    }

    document.getElementById("screen8").textContent = output;
})

document.getElementById("fetch").addEventListener("click",function(){
    fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        document.getElementById("screen9").textContent = data.name + data.email;
    });
});

document.getElementById("fetcharray").addEventListener("click",function(){
    fetch("https://jsonplaceholder.typicode.com/users").then(function(response){
        return response.json();
    })
    .then(function(data){
        let list = document.getElementById("list");
        list.innerHTML = "";

        for(let i = 0; i < data.length ; i++){
            let li = document.createElement("li");
            li.textContent = data[i].name + " - " + data[i].email;
            list.appendChild(li);
        }


    })
    .catch(function(error){
        document.getElementById("list").textContent = "we got error: " + error.message;
    });

})

document.getElementById("title1").addEventListener("click", function(){


fetch("https://jsonplaceholder.typicode.com/posts")
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        document.getElementById("screen10").textContent ="Title: "+ data[0].title;
    });

})
